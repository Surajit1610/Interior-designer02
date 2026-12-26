import Image from "next/image";
import { studio } from "./content";

export const halfSize = "(max-width: 760px) 94vw, (max-width: 1500px) 52vw, 720px";

export function Picture({ image, className = "", sizes = halfSize, preload = false }: {
  image: { src: string; alt: string }; className?: string; sizes?: string; preload?: boolean;
}) {
  return <div className={"picture " + className}>
    <Image src={image.src} alt={image.alt} fill sizes={sizes} fetchPriority={preload ? "high" : undefined} loading={preload ? "eager" : undefined} />
  </div>;
}

export type Brand = { name?: string; logo?: { src: string; alt: string }; href?: string };

export function Wordmark({ name = studio.name, logo, href = "#top" }: Brand = {}) {
  return <a href={href} className="wordmark" aria-label={name + " home"}>
    {logo ? <span className="brand-logo"><Image src={logo.src} alt="" fill sizes="160px" /></span> : <>
      <span aria-hidden="true" className="brand-mark"><i /><i /></span>
      <span aria-hidden="true">{name === studio.name ? <>AAVEN <small>Living</small></> : name}</span>
    </>}
  </a>;
}
