import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { headers } from "next/headers";
import { requireAdmin } from "../features/auth/authorization";
import { cache, type CSSProperties } from "react";
import type { Metadata } from "next";
import { faqs, imagery, navigation, process, projects, rooms, services } from "./content";
import { homepageText, homepageTextFields } from "./homepage-content";
import { whatsappLink } from "../features/content/whatsapp";
import { getHomeContent } from "../features/content/public-data";
import { ConsultationForm } from "./consultation";
import { publicOfficeEnabled } from "../features/office/public";
import { DesignShowcase, Header, Services } from "./interactions";
import { motionTokens } from "./motion";
import { Picture, Wordmark } from "./visuals";

export const dynamic = "force-dynamic";

const contentForHome = cache(() => getHomeContent().catch(() => {
    console.error("AAVEN homepage content is temporarily unavailable.");
    return undefined;
  }));

export async function generateMetadata(): Promise<Metadata> {
  const settings = (await contentForHome())?.settings;
  const name = settings?.name ?? "AAVEN Living";
  return {
    title: settings?.seo?.title ?? name + " | Contemporary home interiors in Kolkata",
    description: settings?.seo?.description ?? "Explore practical apartment interiors, room ideas and materials from " + name + ", a fictional Kolkata design studio.",
  };
}

export default async function Home() {
  const [content, admin] = await Promise.all([
    contentForHome(),
    headers().then(requireAdmin).catch(() => null),
  ]);
  const settings = content?.settings;
  const brand = { name: settings?.name, logo: settings?.logo };
  const savedCopy = settings?.homepage?.copy;
  const copy = Object.fromEntries(homepageTextFields.map(([key, , fallback]) => [key, savedCopy?.[key] ?? fallback]));
  const images = settings?.homepage?.images;
  const activeRooms = rooms.map((room, index) => ({
    ...room, title: copy["roomTitle" + index], description: copy["roomDescription" + index],
    details: copy["roomDetails" + index].split(/\r?\n/).map((line) => line.trim()).filter(Boolean),
    image: images?.["room" + index] ?? room.image,
  }));
  const whatsapp = whatsappLink(settings?.whatsappNumber);
  const published = content?.projects.flatMap((item) => item.image ? [{
    id: item.slug, title: item.name, category: item.category, image: item.image,
    summary: item.description, detail: item.detail, isDemo: item.isDemo,
  }] : []);
  const offerings = content?.services.map((item, index) => ({
    label: item.title, description: item.description, image: item.image ?? services[index % services.length].image,
  }));
  return <div id="top" style={motionTokens as CSSProperties}>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header brand={brand} showAdminDashboard={Boolean(admin)} />
    <main id="main">
      <section className="hero wrap" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="eyebrow hero-enter">{copy.heroEyebrow}</p>
          <h1 id="hero-heading" className="hero-enter">{copy.heroHeading}<br className="hero-break" /> <span>{copy.heroAccent}</span></h1>
          <p className="hero-description hero-enter">{savedCopy?.heroDescription ?? settings?.description ?? homepageText.heroDescription[1]}</p>
          <div className="hero-actions hero-enter">
            <a className="button primary" href="#consultation">Book a Design Consultation <ArrowUpRight size={18} /></a>
            <a className="button secondary" href="#projects">Explore Our Projects <ArrowDown size={17} /></a>
          </div>
        </div>
        <figure className="hero-visual">
          <div className="hero-frame"><Picture image={images?.hero ?? imagery.hero} className="hero-photo" preload /></div>
          <figcaption><span>{copy.heroCaption}</span><span>{copy.heroImageLabel}</span></figcaption>
        </figure>
      </section>

      <DesignShowcase projects={content?.managedProjects ? published ?? [] : projects} rooms={activeRooms}
        copy={{ roomsHeading: copy.roomsHeading, roomsDescription: copy.roomsDescription, projectsHeading: copy.projectsHeading }} />
      <Services services={content?.managedServices ? offerings ?? [] : services} heading={copy.servicesHeading} description={copy.servicesDescription} />

      <section id="about" className="section wrap">
        <div className="material-layout">
          <figure className="material-visual">
            <Picture image={images?.approachRoom ?? imagery.dining} className="material-room" />
            <Picture image={images?.approachSample ?? imagery.materials} className="material-sample" sizes="(max-width: 760px) 44vw, 280px" />
            <figcaption>{copy.approachCaption}</figcaption>
          </figure>
          <div className="material-copy">
            <p className="eyebrow">Our design approach</p>
            <h2>{copy.approachHeading}</h2>
            <p>{copy.approachText}</p>
            <p>{copy.approachNotes}</p>
          </div>
        </div>
      </section>

      <section className="section process"><div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">The design process</p><h2>{copy.processHeading}</h2></div><a className="text-link" href="#consultation">Start with a consultation <ArrowRight size={17} /></a></div>
        <ol className="process-grid">{process.map((step, index) => <li key={step.title} style={{ "--step": index } as CSSProperties}>
          <span className="step-number">{index + 1}</span><h3>{copy["stepTitle" + index]}</h3><p>{copy["stepText" + index]}</p>
        </li>)}</ol>
      </div></section>

      <section id="consultation" className="consultation"><div className="wrap consultation-layout">
        <div className="consultation-copy"><p className="eyebrow">Design consultation</p><h2>{copy.consultationHeading}<br /> {copy.consultationHeadingEnd}</h2><p>{copy.consultationDescription}</p><Link className="text-link estimate-link" href="/estimate">Estimate your budget <ArrowUpRight size={17} /></Link><div className="plan-motif" aria-hidden="true"><i /><i /><i /></div></div>
        <ConsultationForm enabled={publicOfficeEnabled()} />
      </div></section>

      <section className="section wrap faq-layout" id="faq"><div><p className="eyebrow">FAQs</p><h2>{copy.faqHeading}</h2></div>
        <div className="faq-list">{faqs.map((item, index) => <details key={item.question} name="faq"><summary>{copy["faqQuestion" + index]}<Plus size={20} aria-hidden="true" /></summary><p>{copy["faqAnswer" + index]}</p></details>)}</div>
      </section>
    </main>
    <footer className="footer"><div className="wrap">
      <div className="footer-top">
        <div><Wordmark {...brand} /><p>{copy.footerLocation} · Fictional design studio</p>
          <div className="footer-contact">
            {settings?.address && <span>{settings.address}</span>}
            {settings?.openingHours && <span>{settings.openingHours}</span>}
            {settings?.publicEmail && <a href={"mailto:" + settings.publicEmail}>{settings.publicEmail}</a>}
            {settings?.publicPhone && <a href={"tel:" + settings.publicPhone}>{settings.publicPhone}</a>}
            {whatsapp && <a href={whatsapp}>WhatsApp</a>}
            {settings?.mapUrl && <a href={settings.mapUrl}>Directions</a>}
            {settings?.socialLinks.map(({ label, url }) => <a key={url + label} href={url}>{label}</a>)}
          </div>
        </div>
        <nav aria-label="Footer navigation">{navigation.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}</nav>
        <a className="text-link" href="#consultation">Book a Consultation <ArrowUpRight size={18} /></a>
      </div>
      <div className="footer-bottom"><p>Portfolio demo · Original concept imagery</p><Link className="text-link" href={admin ? "/admin" : "/admin/login"} prefetch={false}>{admin ? "Admin dashboard" : "Admin sign in"}</Link><details id="privacy"><summary>Privacy</summary><p>When online enquiries are enabled, we store what you submit and use your contact details to follow up on your request.</p></details></div>
    </div></footer>
  </div>;
}