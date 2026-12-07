import { Metadata } from 'next';
import { FounderProfile } from './FounderProfile';

export const metadata: Metadata = {
  // Branded page: clean title + description only. " | Wandering Kite" comes from the root template.
  title: 'Our Founder',
  description:
    "Meet the founder of Wandering Kite Studio in Coimbatore: the creative journey, professional expertise and contact details.",
  openGraph: {
    title: 'Our Founder | Wandering Kite',
    description:
      "Meet the visionary behind Wandering Kite Studio in Coimbatore. Learn about our founder's creative journey and professional expertise.",
    url: 'https://www.wanderingkite.in/about/founder',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.wanderingkite.in/about/founder',
  },
};

export default function FounderPage() {
  return <FounderProfile />;
}
