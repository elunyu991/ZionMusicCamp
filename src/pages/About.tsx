import { CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import AboutSection from "@/components/AboutSection";
import GraduationSection from "@/components/GraduationSection";
import { coreValues, coreObjectives, campInfo } from "@/lib/camp";

const About = () => {
  return (
    <>
      <PageHeader
        eyebrow="Our Story · Arise Shine"
        title="About Zion Music Camp"
        subtitle="A faith-based music institute in Soroti, Uganda — nurturing young Christians through music education, talent development, and spiritual formation."
      />

      <AboutSection />

      {/* Core values & objectives */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
              What We Stand For
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
              Institutional Values
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {coreValues.map((v) => (
              <div
                key={v.title}
                className="bg-card p-6 rounded-xl shadow-sm border border-border hover-lift"
              >
                <h3 className="font-heading text-lg font-bold text-primary mb-3">
                  {v.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="font-heading text-xl font-bold text-primary mb-6">
                Core Objectives
              </h3>
              <div className="space-y-4">
                {coreObjectives.map((o) => (
                  <div key={o} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <p className="font-body text-muted-foreground">{o}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-navy-gradient rounded-2xl p-8 text-gold-light">
              <h3 className="font-heading text-xl font-bold text-gold mb-4">
                Target Audience
              </h3>
              <ul className="space-y-3 font-body text-sm text-gold-light/80">
                <li>• Children and youth aged 6–25</li>
                <li>• Church-based music teams and choirs</li>
                <li>• Schools and Christian fellowships</li>
                <li>• Aspiring gospel artists and worship leaders</li>
              </ul>
              <p className="font-body text-sm text-gold-light/60 mt-6 leading-relaxed">
                We operate under the fellowship of the {campInfo.church}, with
                training centers in Kichinjagi, Ocero, Mbale, and Agama.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GraduationSection />
    </>
  );
};

export default About;
