import { PageBanner } from "@/components/Blocks";
import Link from "next/link";
import { IMG, team } from "@/lib/site";
export const metadata = { title: "Management" };
const initials = (n: string) => n.split(" ").filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join("");
export default function Management() {
  return (
    <>
      <PageBanner title="Management" />
      <section className="section"><div className="container">
        <div className="letter letter-full">
          <p><strong>Dear Valued Stakeholders,</strong></p>
          <p>It is with immense pride and a deep sense of responsibility that we address you today as an accountable person of LIMAZ, a leading force in the global Agro-based manufacturing industry. Our commitment is to deliver the finest makhana and turmeric products, rooted in traditional cultivation and innovative processing, to meet the growing global demand for this nutritious and versatile superfood and spices. India, the world&apos;s largest producer of makhana, is at the forefront of a revolutionary wave in agriculture, and we at LIMAZ are proud to lead the charge in the eastern region, particularly in states like Bihar. Our vision is not just to produce; it is to cultivate a sustainable ecosystem that empowers our partner farmers, drives agricultural development, and elevates the status of makhana as a staple in diets worldwide.</p>
          <p>Our journey begins with the careful cultivation of makhana, and turmeric sourced directly from our own farm and network of skilled farmers. We then apply stringent quality control measures at our state-of-the-art processing facilities to ensure every product is a testament to purity, nutrition, and taste. We are constantly innovating, exploring new flavors and product lines to cater to diverse consumer preferences and expand the applications of makhana and turmeric in the global market. We ensure fair practices and support for our farming partners, fostering sustainable livelihoods and boosting the rural economy. With a strong export market in the US, Canada, and Middle East, we are committed to increasing our global presence and introducing the unique benefits of makhana &amp; turmeric to new audiences.</p>
          <p>As we continue to grow, we invite you to join us in this exciting journey. Whether you are a consumer, a business partner, or a member of the agricultural community, your role is vital in shaping the future of makhana and other agro-based products. Together, we can ensure that LIMAZ continues to set the standard for quality, innovation, and social responsibility in the field of Agriculture-based products industry.</p>
          <p className="sign">— Leadership, Limaz Enterprises</p>
        </div>
        <figure className="governance">
          <img src={`${IMG}/governance-structure.png`} alt="Limaz governance structure: Proprietor and Board Members, then CEO, then three Directors (Operation & Supply Chain; Legal, Governance, Risks & Compliance; Strategy & Growth), each with their team members" loading="lazy" />
        </figure>
      </div></section>
      <section className="section alt"><div className="container">
        <div className="section-head"><span className="eyebrow">Leadership</span><h2>Core Team</h2></div>
        <div className="team">
          {team.map((m) => (
            <Link className="member" key={m.slug} href={`/management/${m.slug}/`}>
              {m.photo
                ? <img className="avatar avatar-photo" src={`${IMG}/${m.photo}`} alt={m.name} loading="lazy" />
                : <div className="avatar">{initials(m.name)}</div>}
              <h3>{m.name}</h3>
              <p>{m.role}</p>
              <span className="member-more">View profile →</span>
            </Link>
          ))}
        </div>
      </div></section>
    </>
  );
}
