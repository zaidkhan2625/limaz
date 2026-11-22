/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",        // builds a plain static site in /out (works on Plesk or Vercel)
  trailingSlash: true,     // /about/ -> out/about/index.html
  images: { unoptimized: true },
};
export default nextConfig;
