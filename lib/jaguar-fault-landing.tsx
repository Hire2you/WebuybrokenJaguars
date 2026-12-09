import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Check, AlertTriangle } from "lucide-react";
import Button from "@/components/Button";
import Section from "@/components/Section";
import ValuationForm from "@/components/ValuationForm";
import JsonLd from "@/components/JsonLd";
import FAQ from "@/app/components/FAQ";
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from "@/components/siteContact";
import { buildPageMetadata, locationPageJsonLd } from "@/lib/seo";

export type JaguarFaultContent = {
  model: "XE" | "F-Pace";
  slug: string;
  h1: string;
  metaTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryTerm: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[]; links?: { label: string; href: string }[] }[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
};

export function jaguarFaultMetadata(page: JaguarFaultContent): Metadata {
  return {
    ...buildPageMetadata({ title: page.metaTitle, description: page.description, path: `/${page.slug}`, ogImage: page.image }),
    title: { absolute: page.metaTitle },
  };
}

export default function JaguarFaultLanding({ page }: { page: JaguarFaultContent }) {
  const modelSlug = page.model === "F-Pace" ? "f-pace" : "xe";
  return <>
    <JsonLd data={locationPageJsonLd({ title: page.metaTitle, description: page.description, path: `/${page.slug}`, serviceType: `Buying Jaguar ${page.model} cars with a reported timing-chain fault`, areaServed: ["England", "Scotland", "Wales", "Mainland UK"], faqs: page.faqs, breadcrumbName: `Jaguar ${page.model} timing-chain fault` })} />
    <Section id="fault-hero" background="offwhite" className="!pt-10 !pb-12 md:!py-16">
      <nav aria-label="Breadcrumb" className="mb-7 text-sm text-brand-slate"><Link href="/" className="underline underline-offset-4">Home</Link><span aria-hidden="true"> / </span><Link href={`/sell-my-jaguar-${modelSlug}`} className="underline underline-offset-4">Jaguar {page.model}</Link><span aria-hidden="true"> / </span><span>Timing-chain fault</span></nav>
      <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">Jaguar specialists · {page.model}</p><h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.08]">{page.h1}</h1><p className="mt-5 text-lg leading-relaxed text-brand-slate">{page.intro}</p><div className="mt-7 flex flex-wrap items-center gap-5"><Button href="#valuation" showArrow size="lg">Get my free valuation</Button><a href={`tel:${SITE_PHONE_TEL}`} className="font-semibold text-brand-green">{SITE_PHONE_DISPLAY}</a></div><p className="mt-4 text-sm text-brand-slate">No repairs required before you ask. No obligation to accept an offer.</p></div>
        <div className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-2xl bg-white shadow-lg"><Image src={page.image} alt={page.imageAlt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" /></div>
      </div>
      <ul className="mt-9 grid gap-3 border-t border-line pt-6 text-sm font-semibold text-ink sm:grid-cols-3">{["Timing-chain fault considered", "Non-runners and MOT failures considered", "Collection and payment terms agreed before handover"].map(text=><li key={text} className="flex items-start gap-2"><Check size={18} className="shrink-0 text-brand-green" aria-hidden="true" />{text}</li>)}</ul>
    </Section>
    <section id="valuation" className="scroll-mt-28 bg-jet-black px-6 py-12 md:py-16"><div className="mx-auto max-w-6xl text-center"><p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Start with the Jaguar you have</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-white">Get an offer for your {page.model}</h2><p className="mx-auto mt-4 max-w-2xl text-white/80">Send the registration, mileage, postcode and details of the fault. Include an existing diagnosis or repair estimate if you have one.</p><div className="mt-8"><ValuationForm /></div><p className="mt-5 text-sm text-white/75">Need to explain the symptoms? <a className="font-semibold text-white underline underline-offset-4" href={`tel:${SITE_PHONE_TEL}`}>Call {SITE_PHONE_DISPLAY}</a>.</p></div></section>
    <Section id="fault-details" background="white"><div className="mx-auto max-w-4xl"><div className="rounded-xl border border-amber-200 bg-amber-50 p-5"><div className="flex gap-3"><AlertTriangle size={21} className="mt-0.5 shrink-0 text-amber-800" aria-hidden="true"/><div><h2 className="font-bold text-ink">A symptom is not a diagnosis</h2><p className="mt-2 text-sm leading-relaxed text-brand-slate">A noise or warning message can have more than one cause. Describe what you have observed and share a mechanic's diagnosis if available. We will not assume that every engine has the same fault.</p></div></div></div></div></Section>
    {page.sections.map((section,index)=><Section key={section.heading} id={`fault-detail-${index+1}`} background={index%2===0?"offwhite":"white"}><div className="mx-auto max-w-4xl"><h2 className="text-3xl font-bold tracking-tight text-ink">{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph} className="mt-5 text-base leading-relaxed text-brand-slate md:text-lg">{paragraph}</p>)}{section.bullets?<ul className="mt-6 grid gap-3 sm:grid-cols-2">{section.bullets.map(item=><li key={item} className="flex gap-3 text-brand-slate"><Check size={19} className="mt-1 shrink-0 text-brand-green" aria-hidden="true"/>{item}</li>)}</ul>:null}{section.links?<div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">{section.links.map(link=>link.href.startsWith("http")?<a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-green underline underline-offset-4">{link.label}</a>:<Link key={link.href} href={link.href} className="font-semibold text-brand-green underline underline-offset-4">{link.label}</Link>)}</div>:null}</div></Section>)}
    <Section id="selling-steps" background="green" compact><h2 className="text-2xl font-bold text-white">A clear decision before the car moves</h2><ol className="mt-5 grid gap-4 text-white/90 sm:grid-cols-3"><li><strong>1. Share the details.</strong><br/>Tell us what you know about the Jaguar and its fault.</li><li><strong>2. Review the offer.</strong><br/>We explain who is making the offer and the terms before you decide.</li><li><strong>3. Confirm collection.</strong><br/>Agree access, paperwork and cleared payment before handover.</li></ol></Section>
    <FAQ faqs={page.faqs} heading={`Jaguar ${page.model} timing-chain questions`} valuationHref="#valuation" />
    <Section id="related-pages" background="offwhite" compact><h2 className="text-lg font-bold text-ink">More Jaguar information</h2><nav aria-label="Related Jaguar information" className="mt-4 flex flex-wrap gap-5">{page.related.map(link=><Link key={link.href} href={link.href} className="font-semibold text-brand-green underline underline-offset-4">{link.label}</Link>)}</nav></Section>
  </>;
}
