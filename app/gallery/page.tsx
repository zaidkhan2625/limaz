import { PageBanner } from "@/components/Blocks";
import GalleryGrid from "@/components/GalleryGrid";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Gallery" };

export default function Gallery() {
  return (
    <>
      <PageBanner title="Gallery" />
      <section className="gal">
        <div className="container">
          <Reveal className="gal-head">
            <span className="eyebrow">Gallery</span>
            <h2>From our ponds to your plate</h2>
            <p>Our farms, our makhana and turmeric, and how every order is packed and shipped from Katihar.</p>
          </Reveal>
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
