import { Link } from "react-router-dom";
import { ArrowRight, Music, Users, GraduationCap, Sparkles } from "lucide-react";
import aboutImg from "@/assets/photos/DSC_1365.jpg";
import programsImg from "@/assets/photos/IMG_20231203_184050_3.jpg";
import admissionsImg from "@/assets/photos/DSC_1380.jpg";

const highlights = [
  {
    icon: Users,
    title: "Who We Are",
    text: "A faith-based music institute in Soroti, Uganda — nurturing young Christians through music education, talent development, and spiritual formation.",
    image: aboutImg,
    alt: "Zion Music Camp ceremony",
    to: "/about",
    cta: "Our Story",
  },
  {
    icon: Music,
    title: "Our Programs",
    text: "From piano and guitars to vocals, drums, and saxophone — hands-on training in gospel, Lingala, and modern praise styles.",
    image: programsImg,
    alt: "Our band in full swing",
    to: "/programs",
    cta: "Explore Programs",
  },
  {
    icon: GraduationCap,
    title: "Admissions Open",
    text: "Join the Certificate in Contemporary Music Practice — 3 months of practical training, mentoring, and performance. Scholarships available.",
    image: admissionsImg,
    alt: "Graduate holding a certificate",
    to: "/admissions",
    cta: "How to Apply",
  },
];

const HighlightsSection = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
            Zion Music Camp · Soroti
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            Welcome to Zion Music Camp
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          <p className="font-body text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mt-6">
            Every note you play is a step toward your purpose. Discover a place
            where musical excellence meets gospel ministry —{" "}
            <span className="font-heading font-semibold text-gold-dark">
              Arise Shine
            </span>
            .
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="group bg-card rounded-xl overflow-hidden shadow-sm border border-border hover-lift"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={h.image}
                  alt={h.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-gold/20 backdrop-blur-sm flex items-center justify-center">
                  <h.icon className="w-5 h-5 text-gold" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-primary mb-3">
                  {h.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
                  {h.text}
                </p>
                <Link
                  to={h.to}
                  className="inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wider text-gold-dark hover:text-primary transition-colors"
                >
                  {h.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-navy-gradient rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-gold" />
            </div>
            <p className="font-heading text-xl md:text-2xl font-bold text-gold-light max-w-xl">
              Ready to begin your musical journey with us?
            </p>
          </div>
          <Link
            to="/apply"
            className="flex-shrink-0 px-8 py-4 bg-gold font-heading font-semibold text-sm uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
          >
            Apply Online Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
