import { PageBanner } from "@/components/Blocks";
import EnquiryForm from "@/components/EnquiryForm";
import { company } from "@/lib/site";
export const metadata = { title: "Enquiry" };
export default function Enquiry() {
  return (
    <>
      <PageBanner title="Enquiry" />
      <section className="section alt"><div className="container">
        <div className="form-wrap">
          <div className="form-info">
            <h2>Let&apos;s talk business</h2>
            <p>{company.about}</p>
            <ul>
              <li>📞 <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a></li>
              <li>✉️ <a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li>📍 {company.location}</li>
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </div></section>
    </>
  );
}
