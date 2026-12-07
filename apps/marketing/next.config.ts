import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    experimental: {
        // Put the (Tailwind) CSS straight into each page's HTML instead of a separate render-blocking
        // stylesheet request — Lighthouse measured ~460ms of render blocking on mobile from the CSS files.
        inlineCss: true,
    },
    images: {
        // Vercel's Image Optimization pipeline hit its plan quota (402
        // Payment Required on every next/image request, local and remote).
        // unoptimized serves files as-is, bypassing that paid pipeline —
        // no more resizing/format conversion, but images load again for
        // free. Revisit if you upgrade the Vercel plan and want responsive
        // resizing back.
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'umifcvgdbcpqzgjwuoqc.supabase.co',
                pathname: '/storage/v1/object/public/**',
            },
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com',
                pathname: '**',
            },
        ],
    },
    async redirects() {
        return [
            // Old URL /studio was renamed to /studiospace — 301 so ranking/backlinks
            // move to the new URL and the two stop competing (SEO cannibalization).
            // Marketing-only concern — admin has no equivalent route.
            {
                source: '/studio',
                destination: '/studiospace',
                permanent: true,
            },
            // Podcast is part of Studio Space — 301 to /studiospace so old links/bookmarks consolidate.
            {
                source: '/podcast',
                destination: '/studiospace',
                permanent: true,
            },
            // The old Coimbatore wedding-city page merged into the one local photography page (all photography, not
            // just weddings), so the two stop competing for "photographer in Coimbatore". Other city pages stay.
            {
                source: '/photography/wedding-photographer-in-coimbatore',
                destination: '/photography-in-coimbatore',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
