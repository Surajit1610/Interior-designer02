"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, Menu, Minus, Plus, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navigation, type rooms, type Concept, type Service } from "./content";
import { easing, timing } from "./motion";
import { Picture, Wordmark, type Brand } from "./visuals";

export function Header({ brand, showAdminDashboard = false }: { brand?: Brand; showAdminDashboard?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const action = (className: string, onClick?: () => void) => showAdminDashboard
    ? <Link className={className} href="/admin" prefetch={false} onClick={onClick}>Admin dashboard <ArrowUpRight size={16} /></Link>
    : <a className={className} href="#consultation" onClick={onClick}>Book a Consultation <ArrowUpRight size={16} /></a>;
  return <header className="site-header" onKeyDown={(event) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }}>
    <div className="wrap header-inner">
      <Wordmark {...brand} />
      <nav aria-label="Main navigation" className="desktop-nav">
        {navigation.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
      </nav>
      {action("button primary header-cta")}
      <button ref={menuButton} type="button" className="icon-button menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <nav id="mobile-nav" aria-label="Mobile navigation" className="mobile-nav" hidden={!open}>
      {navigation.map(({ label, href }) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      {action("button primary", () => setOpen(false))}
    </nav>
  </header>;
}

function SwitchingPhoto({ image }: { image: (typeof rooms)[number]["image"] }) {
  const reduce = useReducedMotion();
  return <div className="switching-photo">
    <AnimatePresence initial={false}>
      <motion.div className="photo-layer" key={image.src} initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : timing.switch / 1000, ease: easing }}>
        <Picture image={image} />
      </motion.div>
    </AnimatePresence>
  </div>;
}

type Project = Concept;

function ProjectDialog({ project, dialogRef, onClose }: {
  project?: Project;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onClose: () => void;
}) {
  useEffect(() => {
    if (project && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [project, dialogRef]);

  return <dialog ref={dialogRef} className="modal" aria-labelledby="project-title" onClose={onClose} onClick={(event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }}>
    {project && <div className="modal-inner">
      <button type="button" className="icon-button modal-close" aria-label="Close project" onClick={() => dialogRef.current?.close()}><X /></button>
      <Picture image={project.image} sizes="(max-width: 760px) 95vw, 720px" />
      <div className="modal-copy">
        <p className="eyebrow">{project.category}</p>
        <h2 id="project-title">{project.title}</h2>
        <p>{project.detail}</p>
        <a className="text-link" href="#consultation" onClick={() => dialogRef.current?.close()}>Discuss your space <ArrowRight size={17} /></a>
      </div>
    </div>}
  </dialog>;
}

type Room = Omit<(typeof rooms)[number], "details"> & { details: string[] };

export function DesignShowcase({ projects, rooms, copy }: {
  projects: readonly Concept[]; rooms: readonly Room[];
  copy: { roomsHeading: string; roomsDescription: string; projectsHeading: string };
}) {
  const [roomIndex, setRoomIndex] = useState(0);
  const [project, setProject] = useState<Project>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const room = rooms[roomIndex];
  const roomProject = projects.find((item) => item.id === room.project);

  function showProject(item: Project) {
    setProject(item);
  }

  function moveRoom(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offsets = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
    let next = index;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = rooms.length - 1;
    else if (event.key in offsets) next = (index + offsets[event.key as keyof typeof offsets] + rooms.length) % rooms.length;
    else return;
    event.preventDefault();
    setRoomIndex(next);
    tabs.current[next]?.focus();
  }

  return <>
    <section id="design-ideas" className="section explorer">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow">Design ideas</p><h2>{copy.roomsHeading}</h2></div>
          <p>{copy.roomsDescription}</p>
        </div>
        <div className="room-layout">
          <div className="room-controls" role="tablist" aria-label="Rooms">
            {rooms.map((item, index) => <button type="button" key={item.label}
              ref={(element) => { tabs.current[index] = element; }}
              role="tab" id={"room-tab-" + index} aria-controls="room-feature"
              aria-selected={index === roomIndex} tabIndex={index === roomIndex ? 0 : -1}
              onClick={() => setRoomIndex(index)} onKeyDown={(event) => moveRoom(event, index)}>
              {item.label}<ArrowUpRight size={17} aria-hidden="true" />
            </button>)}
          </div>
          <div className="room-feature" role="tabpanel" id="room-feature" aria-labelledby={"room-tab-" + roomIndex}>
            <SwitchingPhoto image={room.image} />
            <div className="room-copy">
              <div key={room.label} className="fade-copy">
                <h3>{room.title}</h3><p>{room.description}</p>
                <ul>{room.details.map((detail) => <li key={detail}><Check size={16} aria-hidden="true" /> {detail}</li>)}</ul>
                {roomProject ? <button type="button" className="text-link" onClick={() => showProject(roomProject)}>View related concept <ArrowRight size={17} /></button> :
                  <a className="text-link" href="#consultation">Plan this room <ArrowRight size={17} /></a>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="projects" className="section wrap">
      <div className="section-heading"><div><p className="eyebrow">Design concepts</p><h2>{copy.projectsHeading}</h2></div>{projects.length > 0 && <p>{projects.every((item) => item.isDemo !== false) ? "Explore fictional design concepts illustrated with original visualizations." : "Explore apartment interiors, layouts and materials. Concept visualizations are identified on each project."}</p>}</div>
      {projects.length === 0 && <p>No projects are currently published.</p>}
      <div className="project-grid">{projects.map((item) => <article key={item.id} className="project">
        <button type="button" className="project-image" aria-label={"View project: " + item.title} onClick={() => showProject(item)} tabIndex={-1}>
          <Picture image={item.image} />
        </button>
        <div className="project-info">
          <div><p className="project-category">{item.category}{item.isDemo === true && " · Design concept"}</p><h3>{item.title}</h3><p>{item.summary}</p></div>
          <button type="button" className="text-link" aria-label={"View project: " + item.title} onClick={() => showProject(item)}>View Project <ArrowUpRight size={16} /></button>
        </div>
      </article>)}</div>
    </section>
    <ProjectDialog project={project} dialogRef={dialogRef} onClose={() => setProject(undefined)} />
  </>;
}

export function Services({ services, heading, description }: { services: readonly Service[]; heading: string; description: string }) {
  const [active, setActive] = useState<number | null>(0);
  const service = services[active ?? 0] ?? services[0];
  return <section id="services" className="section services"><div className="wrap">
    <div className="section-heading"><div><p className="eyebrow">Services</p><h2>{heading}</h2></div><p>{description}</p></div>
    <div className="service-layout">
      <div className="service-list">{services.map((item, index) => <div className="service" key={item.label}>
        <h3><button type="button" id={"service-" + index} aria-expanded={active === index} aria-controls={"service-body-" + index} onClick={() => setActive(active === index ? null : index)}>{item.label}{active === index ? <Minus size={20} /> : <Plus size={20} />}</button></h3>
        <div id={"service-body-" + index} aria-labelledby={"service-" + index} hidden={active !== index}><p className="fade-copy">{item.description}</p></div>
      </div>)}</div>
      {service && <figure className="service-figure"><SwitchingPhoto image={service.image} /><figcaption>{service.image.src.startsWith("/interiors/") ? "Design visualization" : service.label}</figcaption></figure>}
    </div>
  </div></section>;
}
