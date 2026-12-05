import {Header, PropertyGallery, Testimonials} from "../components/interactions";
import {HeroPhoto, Photo, SectionHeading, Wordmark} from "../components/visuals";
import {InquiryButton} from "../components/inquiry";
import {Scrolling} from "../components/editorial-motion";
import {navigation, neighbourhoods, services} from "../data/editorial";

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-image"><HeroPhoto/></div>
    <div className="hero-shade" />
    <div className="hero-copy wrap">
      <p className="eyebrow hero-label">Canadian luxury real estate</p>
      <h1 id="hero-title"><span>Discover a Different</span>{" "}<span><em>Perspective</em> on</span>{" "}<span>Luxury Living.</span></h1>
      <p className="hero-summary">Distinctive homes and dedicated real estate guidance, from Ontario to the Pacific coast.</p>
      <div className="actions"><a className="button light" href="#properties">Explore Properties</a><a className="button outline" href="#about">Discover Our Approach</a></div>
    </div>
    <div className="hero-base wrap"><a href="#about"><span />Scroll to explore</a><p>Ontario &nbsp; / &nbsp; British Columbia</p></div>
  </section>;
}

function Introduction() {
  return <section className="introduction wrap" id="about">
    <div className="intro-copy">
      <SectionHeading label="The Alder & Vale approach">A home should feel <em>entirely your own.</em></SectionHeading>
      <p data-reveal>We represent distinctive Canadian homes and the people drawn to them. We pay attention to how a house sits on its land, how light moves through its rooms and what it feels like to live there.</p>
      <a className="text-link" href="#services">How we work</a>
    </div>
    <figure data-reveal><div className="intro-image"><Photo image="photo-1600210492486-724fe5c67fb0" alt="A quiet living room with layered natural materials" sizes="(max-width: 700px) 94vw, 42vw" /></div><figcaption>Materials, light and the way we live.</figcaption></figure>
  </section>;
}

function Featured() {
  return <section className="featured surface" id="properties"><div className="wrap">
    <div className="section-rule" />
    <div className="section-lead"><SectionHeading label="The collection">Featured <em>properties.</em></SectionHeading><p>Four distinctive residences across Ontario and British Columbia. Sample listings in Canadian dollars.</p></div>
    <a className="text-link collection-link" href="#collection">View All Properties</a>
    <div id="collection"><PropertyGallery /></div>
  </div></section>;
}

function Services() {
  return <section className="services wrap" id="services">
    <SectionHeading label="Buying, selling and leasing">Expertise with a <em>personal touch.</em></SectionHeading>
    <div className="service-grid">{services.map((service)=><article key={service.id} id={service.id} data-reveal><div className="section-rule"/><h3>{service.title}</h3><p>{service.text}</p></article>)}</div>
  </section>;
}

function Neighbourhoods() {
  return <section className="neighbourhoods surface" id="neighbourhoods"><div className="wrap">
    <div className="section-lead"><SectionHeading label="Neighbourhoods">Places with <em>character.</em></SectionHeading><p>From established lakeside streets to the forests of the North Shore.</p></div>
    <div className="place-grid">{neighbourhoods.map((place)=><figure className="place" key={place.name}><Photo image={place.image} alt={place.alt} sizes="(max-width: 700px) 92vw, (max-width: 1000px) 45vw, 24vw"/><figcaption><p className="eyebrow">{place.province}</p><h3>{place.name}</h3></figcaption></figure>)}</div>
  </div></section>;
}

function Statement() {
  return <section className="statement">
    <Photo image="photo-1600566753190-17f0baa2a6c3" alt="Contemporary home with timber cladding, broad windows and a stone terrace" sizes="100vw"/>
    <div className="statement-shade"/>
    <div className="wrap statement-copy"><SectionHeading label="The homes we look for">Architecture to <em>live in.</em></SectionHeading><a className="button light" href="#properties">Explore the Collection</a></div>
  </section>;
}

function Contact() {
  return <section id="contact" className="contact"><div className="wrap">
    <SectionHeading label="Contact Alder & Vale">Your Next Chapter <em>Begins Here.</em></SectionHeading>
    <p>Tell us what you’re looking for, where you’d like to live or what you’re thinking of selling.</p>
    <div className="actions"><InquiryButton/><a className="button outline" href="#properties">Explore Properties</a></div>
    <p className="demo-note">Concept prototype · Inquiries can be previewed here</p>
  </div></section>;
}

function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="section-rule" />
    <div className="footer-main" data-reveal><Wordmark /><nav aria-label="Footer navigation">{navigation.filter(([label])=>["Properties","Neighbourhoods","About","Contact"].includes(label)).map(([label,href])=><a href={href} key={label}>{label}</a>)}</nav><a href="mailto:hello@alderandvale.example">hello@alderandvale.example</a></div>
    <div className="footer-base"><span>Concept A · Prepared for Sina Tajbaksh</span><a href="#top">Back to top</a></div>
  </div></footer>;
}

export default function Home() {
  return <div id="top"><Header/><main id="main"><Hero/><Introduction/><Featured/><Services/><Neighbourhoods/><Statement/><Testimonials/><Contact/></main><Footer/><Scrolling/></div>;
}
