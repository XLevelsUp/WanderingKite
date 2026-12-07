import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, MessageCircle, Mic, Phone } from 'lucide-react';
import { Footer } from '@/components/shared/Footer';
import { StudioFAQ } from '@/components/studio/StudioFAQ';
import { STUDIO_WRAP } from '@/components/studio/wrap';
import { StudioCarousel } from '@/components/sections/StudioCarousel';
import { JsonLd } from '@/lib/schema-helpers';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { siteConfig } from '@/config/site';
import { openingHoursLines } from '@/lib/hours';

/**
 * The one local page for the studio (same idea as colorwhistle.com/coimbatore-agency): all the "in Coimbatore"
 * wording lives here, while /studiospace stays general. Linked from the footer and listed in the sitemap.
 * Facts only — taken from the studio page, its FAQ and config (address, hours, phone).
 */
const PATH = '/studio-space-in-coimbatore';
const URL = `${siteConfig.url}${PATH}`;
const TITLE = 'Photography Studio for Rent in Coimbatore | Studio Space';
const DESCRIPTION =
  'Photography and video studio for rent in Coimbatore: 1200 sq ft in RS Puram with an infinity wall, Godox lighting, 9 backdrops, makeup room and podcast setup.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: '/og-studio.jpg', width: 1200, height: 630 }] },
};

const FAQS = [
  {
    question: 'Where is the studio in Coimbatore?',
    answer: `We are at ${siteConfig.contact.address.street}, ${siteConfig.contact.address.city} ${siteConfig.contact.address.zip}, with free parking. Clients from Tirupur, Erode and Salem visit us regularly — easy to reach within an hour.`,
  },
  {
    question: 'What is included when I rent the studio?',
    answer: 'A 1200 sq ft space with 14 ft ceilings, an infinity wall, 9 backdrops, Godox lighting and a makeup room. You are welcome to bring your own cameras, lenses and lights too.',
  },
  {
    question: 'Can I book the studio by the hour?',
    answer: 'Yes. The studio can be booked by the hour, half day or full day. See current rates on the studio page or message us on WhatsApp to check a slot.',
  },
  {
    question: 'Is the studio suitable for YouTube videos and corporate shoots?',
    answer: 'Yes. The studio is used for YouTube videos, corporate shoots, reels, music videos, fashion and product photography.',
  },
  {
    question: 'Can I record a podcast at the studio?',
    answer: 'Yes. Podcast recording runs inside the same RS Puram studio, with multi-camera setups, lighting and studio microphones.',
  },
];

export default function StudioSpaceInCoimbatorePage() {
  const tel = `tel:${siteConfig.contact.studioPhone.replace(/[^0-9+]/g, '')}`;
  const { address } = siteConfig.contact;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Photography studio rental in Coimbatore',
      serviceType: 'Photography and video studio rental',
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
        { '@type': 'ListItem', position: 1, name: 'Studio Space', item: `${siteConfig.url}/studiospace` },
        { '@type': 'ListItem', position: 2, name: 'Studio for rent in Coimbatore', item: URL },
      ],
    },
  ];

  const cta = 'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-[filter,transform] duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className="min-h-screen bg-background">
        {/* ── Hero ── */}
        <section>
          <div className={`${STUDIO_WRAP} grid gap-10 pb-12 pt-28 sm:pb-16 sm:pt-32 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pt-36`}>
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
                <Link href="/studiospace" className="hover:text-foreground">Studio Space</Link>
                <span aria-hidden className="mx-2">/</span>
                <span className="text-foreground">Coimbatore</span>
              </nav>
              <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-text">RS Puram, Coimbatore</p>
              <h1 className="mt-4 font-bold leading-tight tracking-[-0.02em]">
                <span className="block text-3xl text-foreground sm:text-4xl lg:text-[2.75rem]">Photography Studio</span>
                <span className="mt-2 block text-2xl text-accent-text sm:text-3xl">for Rent in Coimbatore</span>
              </h1>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground lg:col-span-5">
              <p>
                Studio Space is a 1200 sq ft photography and video studio in RS Puram, Coimbatore — with 14 ft ceilings, an
                infinity wall, 9 backdrops, Godox lighting and a makeup room. Book it by the hour, half day or full day.
              </p>
              <p>Photographers, brands and creators from across Coimbatore, Tirupur, Erode and Salem use it for fashion, product, YouTube, reels and corporate shoots.</p>
              <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                <a
                  href={generateWhatsAppLink('studio', "Hi! I'd like to book the studio in Coimbatore. Is my slot available?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cta} bg-primary text-primary-foreground hover:brightness-110`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Check a slot
                </a>
                <Link href="/studiospace#studio-pricing" className={`${cta} border border-border text-foreground hover:border-foreground`}>
                  See rates
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Real photos of the studio ── */}
        <StudioCarousel first={false} />

        {/* ── Podcast studio in Coimbatore ── */}
        <section aria-labelledby="podcast-heading" className="mt-16 border-t border-border sm:mt-20">
          <div className={`${STUDIO_WRAP} grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-text">
                <Mic className="h-3.5 w-3.5" aria-hidden />
                Podcast studio
              </p>
              <h2 id="podcast-heading" className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Podcast recording in Coimbatore</h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground lg:col-span-7">
              <p>Record your podcast in the same RS Puram studio, with multi-camera setups, lighting and studio microphones — from solo episodes to full video production.</p>
              <Link href="/studiospace#podcast" className="inline-flex items-center gap-2 font-semibold text-accent-text underline underline-offset-4">
                See podcast packages
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Visit: address, hours, phone ── */}
        <section aria-labelledby="visit-heading" className="border-t border-border bg-card">
          <div className={`${STUDIO_WRAP} grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-text">Visit us</p>
              <h2 id="visit-heading" className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">The studio in RS Puram</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">Free parking on site. Message us before you come so we can show you around between bookings.</p>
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
                <a href={tel} className="hover:text-accent-text">{siteConfig.contact.studioPhone}</a>
              </li>
            </ul>
          </div>
        </section>

        <StudioFAQ faqs={FAQS} service="studio" />
      </main>
      <Footer account="studio" showInstagram={false} />
    </>
  );
}
