import type {MouseEventHandler} from "react";
import Image, {getImageProps} from "next/image";

export function Wordmark({onClick}: {onClick?: MouseEventHandler<HTMLAnchorElement>}) {
  return <a className="wordmark" href="#top" aria-label="Sina Tajbaksh home" onClick={onClick}>
    <span className="wordmark-mark" aria-hidden="true"/>
    <span className="wordmark-type">Sina Tajbaksh<small>Real Estate</small></span>
  </a>;
}

export function Photo({image, alt, sizes}: {image:string; alt:string; sizes:string}) {
  return <Image src={image} alt={alt} fill sizes={sizes} />;
}

export function HeroPhoto() {
  const {props} = getImageProps({
    src:"photo-1613490493576-7fde63acd811",
    alt:"Contemporary villa with broad terraces overlooking a pool",
    fill:true,
    sizes:"100vw",
    loading:"eager",
    fetchPriority:"high",
  });
  return <picture>
    <source media="(max-width: 700px)" sizes="100vw" srcSet="/photos/hero-portrait-480.webp 480w, /photos/hero-portrait-780.webp 780w, /photos/hero-portrait-1080.webp 1080w"/>
    {/* The picture sources supply an art-directed portrait crop for narrow screens. */}
    <img {...props} alt={props.alt}/>
  </picture>;
}

export function SectionHeading({label, children}: {label:string; children:React.ReactNode}) {
  return <div data-reveal><p className="eyebrow">{label}</p><h2>{children}</h2></div>;
}
