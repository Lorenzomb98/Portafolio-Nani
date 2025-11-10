import SectionHeader from "@/components/SectionHeader";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <SectionHeader
        title="Contact"
        subtitle="For commissions, collaborations, or availability, please get in touch."
      />
      <div className="container-max pb-20">
        <ContactForm />
        <div className="mt-10 text-sm text-neutral-600">
          <p>
            Email: <a href="mailto:hello@nani.studio" className="link-underline">hello@nani.studio</a>
          </p>
          <p className="mt-2">
            Instagram: <a href="https://instagram.com" className="link-underline" target="_blank" rel="noreferrer">@nani</a>
          </p>
        </div>
      </div>
    </>
  );
}
