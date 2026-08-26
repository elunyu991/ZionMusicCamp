import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";

const Contact = () => {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="Questions about admissions, fees, or programs? Reach out — our team is happy to help."
      />
      <ContactSection />

      <section className="bg-navy-gradient py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-gold-light mb-4">
            Prefer to apply directly?
          </h2>
          <Link
            to="/apply"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold font-heading font-semibold text-sm uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
          >
            Start Your Application
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Contact;
