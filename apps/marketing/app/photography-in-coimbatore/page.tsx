import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Footer } from '@/components/shared/Footer';
import { StudioFAQ } from '@/components/studio/StudioFAQ';
import { AlbumGrid } from '@/components/photography/AlbumGrid';
import { BookingBand, Breadcrumbs, CitiesBand, PHOTO_WRAP } from '@/components/photography/PhotoChrome';
import { JsonLd } from '@/lib/schema-helpers';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { siteConfig } from '@/config/site';
import { openingHoursLines } from '@/lib/hours';
import { categoryHref, getAlbums, getCatalog, sectionTree } from '@/lib/photography/data';

/**
 * The one local page for photography (same idea as colorwhistle.com/coimbatore-agency): all the "in Coimbatore"
 * wording lives here, while /photography and its section pages stay general. Linked from the footer and listed in
 * the sitemap. Facts only — address, hours and terms come from config and the existing photography FAQ.
 */
const PATH = '/photography-in-coimbatore';
const URL = `${siteConfig.url}${PATH}`;
const TITLE = 'Photographers in Coimbatore';
const DESCRIPTION =
  'Photographers in Coimbatore for candid weddings, family events, corporate shoots and product photography, from our RS Puram studio. Check your date on WhatsApp.';

export const metadata: Metadata = {
  title: TITLE, // + " | Wandering Kite" from the root template
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: `${TITLE} | Wandering Kite`, description: DESCRIPTION, url: URL, images: [{ url: '/og-photography.jpg', width: 1200, height: 630 }] },
};

export const revalidate = 300;

const FAQS = [
  {
    question: 'Where is your photography studio in Coimbatore?',
    answer: `We are at ${siteConfig.contact.address.street}, ${siteConfig.contact.address.city} ${siteConfig.contact.address.zip}. You are welcome to visit to see albums and plan your shoot — message us first so the team is free to meet you.`,
  },
  {
    question: 'Do you photograph weddings across Coimbatore?',
    answer: 'Yes. Coimbatore is our home base, so we cover temple weddings, mandapams, community halls and resort receptions across the city and nearby towns.',
  },
  {
    question: 'How far in advance should I book a photographer in Coimbatore?',
    answer: 'For events and weddings, we recommend booking at least 30 days in advance. Popular muhurtham dates fill up early, so message us as soon as your date is fixed.',
  },
  {
    question: 'Do you also do corporate and product photography in Coimbatore?',
    answer: 'Yes. We shoot corporate events, conferences, headshots, product photography, ads and brand films for businesses in Coimbatore, on location or in our RS Puram studio.',
  },
  {
    question: 'When will we receive our photos?',
    answer: 'Within 7-10 days, you receive professionally edited high-resolution images via cloud link.',
  },
];

export default async function PhotographyInCoimbatorePage() {
  const [cat, local, newest] = await Promise.all([getCatalog(), getAlbums({ city: 'coimbatore', pageSize: 6 }), getAlbums({ pageSize: 6 })]);
  // Albums tagged Coimbatore in the admin; until there are some, show the newest work under a heading that doesn't claim a city.
  const hasLocal = local.albums.length > 0;
  const albums = hasLocal ? local.albums : newest.albums;
  // "What we photograph": each category link pre-filtered to Coimbatore work.
  const groups = cat.sections.flatMap((s) => sectionTree(cat, s.slug).map((g) => ({ ...g, sectionName: s.name })));
  const tel = `tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`;
  const { address } = siteConfig.contact;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Photography in Coimbatore',
      serviceType: 'Wedding, event and commercial photography',
      provider: { '@id': `${siteConfig.url}/#business` },
      areaServed: { '@type': 'City', name: 'Coimbatore', containedInPlace: { '@type': 'State', name: 'Tamil Nadu' } },
      url: URL,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Photography', item: `${siteConfig.url}/photography` },
        { '@type': 'ListItem', position: 2, name: TITLE, item: URL },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        {/* ── Hero ── */}
        <section className="border-b border-border">
          <div className={`${PHOTO_WRAP} grid gap-10 pb-12 pt-28 sm:pb-16 sm:pt-32 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pb-20 lg:pt-36`}>
            <div className="lg:col-span-7">
              <Breadcrumbs items={[{ label: 'Photography', href: '/photography' }, { label: 'Coimbatore' }]} />
              <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-text">RS Puram, Coimbatore</p>
              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[2.75rem]">
                Photographers in Coimbatore
                <span className="mt-2 block text-xl font-semibold text-accent-text sm:text-2xl">Weddings, family events and brands — from our RS Puram studio.</span>
              </h1>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-foreground/80 lg:col-span-5">
              <p>
                Wandering Kite is a Coimbatore photography team based in RS Puram. We photograph weddings, engagements, baby
                and family celebrations, corporate events and products across the city — candid, story-led and planned around
                your day.
              </p>
              <p>Being local means we know Kovai’s mandapams, temples and venues, can visit before the day, and deliver edited images within 7–10 days.</p>
              <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                <a
                  href={generateWhatsAppLink('photography', "Hi! I'm looking for a photographer in Coimbatore. Is my date available?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cta px-6 text-sm font-semibold text-cta-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Check your date
                </a>
                <a
                  href="#coimbatore-work"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-foreground/30 px-6 text-sm font-semibold text-foreground transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  See our Coimbatore work
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Real projects shot in Coimbatore ── */}
        <section id="coimbatore-work" aria-labelledby="work-heading" className="scroll-mt-20">
          <div className={`${PHOTO_WRAP} py-16 sm:py-20 lg:py-24`}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-text">Portfolio</p>
            <h2 id="work-heading" className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{hasLocal ? 'Recent shoots in Coimbatore' : 'Recent shoots'}</h2>
            <div className="mt-8 lg:mt-12">
              <AlbumGrid albums={albums} emptyLabel="Coimbatore albums coming soon" whatsappMessage="Hi! Could you share some of your recent work in Coimbatore?" />
            </div>
          </div>
        </section>

        {/* ── What we photograph, each link pre-filtered to Coimbatore ── */}
        <section aria-labelledby="cover-heading" className="border-t border-border">
          <div className={`${PHOTO_WRAP} py-16 sm:py-20`}>
            <h2 id="cover-heading" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What we photograph in Coimbatore</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5">
              {groups.map((g) => (
                <div key={`${g.section_slug}-${g.slug}`}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-text">{g.name}</p>
                  <ul className="mt-4 flex flex-wrap gap-2 lg:block lg:space-y-2">
                    {g.categories.map((c) => (
                      <li key={c.id}>
                        <Link
                          href={`${categoryHref(c)}?city=coimbatore`}
                          className="inline-flex h-9 items-center rounded-full border border-border px-3 text-sm text-foreground transition-colors hover:border-foreground lg:h-auto lg:rounded-none lg:border-0 lg:px-0 lg:text-base lg:underline lg:decoration-transparent lg:underline-offset-4 lg:hover:decoration-foreground"
                        >
                          {c.subgroup ? `${c.subgroup} · ${c.name}` : c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Visit the studio: address, hours, phone ── */}
        <section aria-labelledby="visit-heading" className="border-t border-border bg-card">
          <div className={`${PHOTO_WRAP} grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-text">Visit us</p>
              <h2 id="visit-heading" className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our studio in RS Puram</h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/80">Drop in to see printed albums, talk through your day and meet the team who will be there.</p>
            </div>
            <ul className="grid gap-6 text-base text-foreground sm:grid-cols-3 lg:col-span-7">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent-text" aria-hidden />
                <span>
                  {address.street}
                  <br />
                  {address.city}, {address.state} {address.zip}
                  <a href={siteConfig.googleBusiness} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm font-semibold text-accent-text underline underline-offset-4">
                    Open in Google Maps
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-accent-text" aria-hidden />
                <span>
                  {openingHoursLines().map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-accent-text" aria-hidden />
                <a href={tel} className="hover:text-accent-text">{siteConfig.contact.phone}</a>
              </li>
            </ul>
          </div>
        </section>

        <StudioFAQ faqs={FAQS} service="photography" />
        <CitiesBand cities={cat.cities.filter((c) => c.slug !== 'coimbatore')} title="We also travel to" />
        <BookingBand
          title="Planning a shoot in Coimbatore?"
          subtitle="Share your date and venue — we’ll confirm availability and send packages within the day."
          message="Hi! I'm planning a shoot in Coimbatore. Is my date available?"
        />
      </main>
      <Footer showInstagram={false} tone="sandstone" section="photography" />
    </>
  );
}
