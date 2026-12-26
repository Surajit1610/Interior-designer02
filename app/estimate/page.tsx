import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BudgetEstimator } from "../../features/budget/estimator";
import { listEstimatePackages } from "../../features/budget/pricing";
import { databaseContentEnabled, getHomeContent, getPublicWhatsApp } from "../../features/content/public-data";
import { enquiryChoices, publicOfficeEnabled } from "../../features/office/public";
import { getDatabase } from "../../lib/db";
import { Wordmark } from "../visuals";
import { motionTokens } from "../motion";
import type { CSSProperties } from "react";

export const metadata = { title: "Budget estimator | AAVEN Living" };
export const dynamic = "force-dynamic";

export default async function EstimatePage() {
  const [packages, services, whatsappNumber, content] = await Promise.all([
    databaseContentEnabled() ? getDatabase().then(listEstimatePackages).catch(() => []) : [],
    enquiryChoices().catch(() => []),
    getPublicWhatsApp().catch(() => undefined),
    getHomeContent().catch(() => undefined),
  ]);

  return <div className="estimate-page" style={motionTokens as CSSProperties}>
    <header className="estimate-header"><div className="wrap header-inner">
      <Wordmark href="/" name={content?.settings.name} logo={content?.settings.logo} />
      <Link href="/" className="text-link"><ArrowLeft size={16} /> Back to home</Link>
    </div></header>
    <main className="section wrap estimate-layout">
      <div className="estimate-intro"><h1>Budget estimator</h1>
        <p>Choose a design package and enter your property area to see an indicative range in rupees.</p>
        <Link href="/#consultation" className="text-link">Book a consultation</Link>
      </div>
      <BudgetEstimator packages={packages} services={services} whatsappNumber={whatsappNumber} canEnquire={publicOfficeEnabled()} />
    </main>
  </div>;
}