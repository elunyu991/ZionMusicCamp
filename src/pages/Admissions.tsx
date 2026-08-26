import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import AdmissionsSection from "@/components/AdmissionsSection";

const Admissions = () => {
  return (
    <>
      <PageHeader
        eyebrow="Join Us"
        title="Admissions"
        subtitle="Every note you play is a step toward your purpose. Apply to the Certificate in Contemporary Music Practice today."
      />
      <AdmissionsSection />

      <section className="bg-navy-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold mb-4">
            Start Your Application
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gold-light mb-6">
            Your musical journey starts here
          </h2>
          <p className="font-body text-base md:text-lg text-gold-light/80 mb-8 max-w-2xl mx-auto">
            Fill out our online application form in a few minutes. Our team will
            reach out to schedule your friendly assessment session and guide you
            through registration.
          </p>
          <Link
            to="/apply"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold font-heading font-semibold text-sm uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
          >
            Apply Online Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Admissions;
