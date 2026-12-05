"use client";
import {useEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function Scrolling() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({anchors:{offset:-76}, smoothWheel:true, lerp:0.15});
      const tick = (time:number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      const enter = gsap.timeline({defaults:{ease:"power3.out"}});
      enter.from(".hero-image", {clipPath:"inset(2.5% 0% 0% 0%)",duration:0.82},0);
      enter.from(".hero-label", {y:7,opacity:0.35,duration:0.42,clearProps:"transform,opacity"},0.04);
      enter.from(".hero h1 span", {y:13,opacity:0.32,duration:0.63,stagger:0.07,clearProps:"transform,opacity"},0.10);
      enter.from(".hero-summary, .hero .actions", {y:9,opacity:0.48,duration:0.48,stagger:0.06,clearProps:"transform,opacity"},0.23);

      const parallax = gsap.matchMedia();
      parallax.add("(min-width: 701px)", () => {
        gsap.to(".hero-image img",{yPercent:5,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
        gsap.from(".statement > img",{clipPath:"inset(4% 0% 0%)",duration:0.85,ease:"power2.out",scrollTrigger:{trigger:".statement",start:"top 91%",once:true}});
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        if(element.getBoundingClientRect().top < window.innerHeight * 0.94) return;
        gsap.from(element, {y:12,opacity:0.68,duration:0.58,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:element,start:"top 96%",once:true}});
      });
      gsap.utils.toArray<HTMLElement>(".section-rule").forEach((element) => gsap.from(element,{scaleX:0.65,transformOrigin:"left",duration:0.72,ease:"power2.out",scrollTrigger:{trigger:element,start:"top 96%",once:true}}));
      return () => { parallax.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => media.revert();
  }, []);
  return null;
}
