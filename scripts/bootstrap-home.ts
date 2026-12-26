import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { createMongoClient } from "../lib/db/client";
import { readDatabaseEnvironment } from "../lib/env";
import { collection } from "../lib/db/collections";
import { budgetPackageSchema, categorySchema, projectSchema, serviceSchema } from "../lib/db/schemas";
import { projects, services } from "../data/studio";

async function main() {
  for (const file of [".env.local", ".env"]) if (existsSync(file)) loadEnvFile(file);
  const env = readDatabaseEnvironment();
  if (!/^aaven(?:_|-)/i.test(env.MONGODB_DB_NAME)) throw new Error("Choose an AAVEN database.");
  const client = createMongoClient(env.MONGODB_URI);
  try {
    await client.connect();
    const db = client.db(env.MONGODB_DB_NAME);
    const createdAt = new Date();
    const timestamps = { createdAt, updatedAt: createdAt };
    await client.withSession((session) => session.withTransaction(async () => {
      const options = { session };
      if (!await collection(db, "projects").findOne({}, options)) {
        for (const [displayOrder, item] of projects.entries()) {
          const category = await collection(db, "projectCategories").findOneAndUpdate(
            { slug: item.slug },
            { $setOnInsert: categorySchema.parse({ ...timestamps, displayOrder, name: item.category, slug: item.slug }) },
            { ...options, upsert: true, returnDocument: "after" },
          );
          if (!category) throw new Error("Unable to initialize a project category.");
          await collection(db, "projects").insertOne(projectSchema.parse({
            ...timestamps, displayOrder, categoryId: category._id, slug: item.slug, title: item.name, propertyType: "Apartment",
            shortDescription: item.description, detailedDescription: item.detail, cover: { localPath: item.image, alt: item.alt },
            isDemo: true, featured: displayOrder === 0, status: "published", publishedAt: createdAt,
          }), options);
        }
      }
      if (!await collection(db, "services").findOne({}, options)) {
        await collection(db, "services").insertMany(services.map((item, displayOrder) => serviceSchema.parse({
          ...timestamps, displayOrder, slug: item.slug, name: item.title, shortDescription: item.description,
          detailedDescription: item.description, image: { localPath: item.image, alt: item.alt }, active: true,
        })), options);
      }
      if (!await collection(db, "budgetPackages").findOne({}, options)) {
        await collection(db, "budgetPackages").insertOne(budgetPackageSchema.parse({
          ...timestamps, displayOrder: 0, slug: "apartment-design-demo", name: "Apartment Design",
          description: "Sample rates for exploring how the budget estimator works.",
          ratePerSqFt: 1000, minimumCost: 150000, lowerBps: 9000, upperBps: 11500,
          inclusions: ["Layout planning", "Materials direction"], propertyTypes: ["Apartment"],
          scopeOptions: [{ key: "full-home", label: "Full-home design", multiplierBps: 10000 }],
          version: 1, isDemo: true, active: true,
        }), options);
      }
    }));
    console.log("AAVEN homepage content and demo pricing are ready. Existing collections were preserved.");
  } finally {
    await client.close();
  }
}

main().catch(() => { console.error("Unable to initialize AAVEN homepage content. Check the database configuration and permissions."); process.exitCode = 1; });