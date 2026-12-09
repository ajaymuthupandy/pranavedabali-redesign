/** @type {import('next').NextConfig} */
// WebP only: AVIF decodes several times slower and caused frame drops while scrolling.
export default { images: { formats: ["image/webp"], qualities: [75, 90, 92] } };
