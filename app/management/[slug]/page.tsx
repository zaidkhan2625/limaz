import Link from "next/link";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/Blocks";
import Reveal from "@/components/Reveal";
import { IMG, team } from "@/lib/site";

// Static export: one page per team member, nothing else.
export const dynamicParams = false;
export function generateStaticParams() {
  return team.map((m) => ({ slug: m.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const m = team.find((t) => t.slug === slug);
  return m ? { title: `${m.name} – ${m.role}`, description: `${m.name}, ${m.role} at Limaz Enterprises, Katihar.` } : {};
}

const initials = (n: string) => n.split(" ").filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join("");

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

export default async function MemberPage({ params }: Props) {
  const { slug } = await params;
  const m = team.find((t) => t.slug === slug);
  if (!m) notFound();

  return (
    <>
      <PageBanner title={m.name} crumb={`Management › ${m.name}`} />
      <section className="section profile">
        <div className="container profile-grid">
          <Reveal className="profile-photo">
            {m.photo
              ? <img src={`${IMG}/${m.photo}`} alt={`${m.name}, ${m.role}`} />
              : <div className="profile-initials">{initials(m.name)}</div>}
          </Reveal>

          <Reveal delay={0.1} className="profile-body">
            <span className="eyebrow">{m.role}</span>
            <h2>{m.name}</h2>

            {m.qualifications ? (
              <>
                <h3>Qualifications &amp; credentials</h3>
                <ul className="profile-list">{m.qualifications.map((q) => <li key={q}><span><Check /></span>{q}</li>)}</ul>
              </>
            ) : (
              <p className="profile-soon">Profile details coming soon.</p>
            )}

            {m.current && (
              <>
                <h3>Currently serving as</h3>
                <ul className="profile-list profile-current">{m.current.map((c) => <li key={c}><span><Check /></span>{c}</li>)}</ul>
              </>
            )}

            {m.past && (
              <>
                <h3>Previously served as</h3>
                <ul className="profile-list">{m.past.map((p) => <li key={p}><span><Check /></span>{p}</li>)}</ul>
              </>
            )}

            <Link className="profile-back" href="/management/">← Back to Management</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
