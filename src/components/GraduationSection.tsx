import { Link } from "react-router-dom";
import { GraduationCap, Award, Sparkles } from "lucide-react";
import featuredImg from "@/assets/photos/DSC_1406.jpg";
import img1 from "@/assets/photos/DSC_1407.jpg";
import img2 from "@/assets/photos/DSC_1382.jpg";
import img3 from "@/assets/photos/DSC_1372.jpg";
import img4 from "@/assets/photos/DSC_1384.jpg";

const highlights = [
  {
    icon: GraduationCap,
    title: "Graduation Ceremony",
    text: "Our students graduate every year in a formal ceremony, receiving certificates in front of family and friends.",
  },
  {
    icon: Award,
    title: "Awards & Recognition",
    text: "Outstanding students are recognized for excellence, dedication, and leadership in music.",
  },
  {
    icon: Sparkles,
    title: "A Community Celebration",
    text: "More than a ceremony — a celebration of growth, talent, and the family that made it possible.",
  },
];

const GraduationSection = () => {
  return (
    <section id="graduation" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
            Graduation & Awards
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            Celebrating Every Milestone
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="rounded-2xl overflow-hidden shadow-xl mb-12 hover-lift">
          <img
            src={featuredImg}
            alt="The graduating class in gowns"
            loading="lazy"
            className="w-full h-64 md:h-96 object-cover"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            {[img1, img2, img3, img4].map((src, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden aspect-[4/3] hover-lift shadow-sm"
              >
                <img
                  src={src}
                  alt="Graduation ceremony moments"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
              Every year, our camp comes together at P.A.G. Agama Assembly Church
              to celebrate our graduates — students who started with a single
              lesson and finished on the stage, certificates in hand and music in
              their hearts. It is the proudest moment of our calendar, and we
              would love for you to be part of it.
            </p>
            <div className="space-y-6 mb-8">
              {highlights.map((h) => (
                <div key={h.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center">
                    <h.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-primary">{h.title}</h4>
                    <p className="font-body text-sm text-muted-foreground mt-1">{h.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/gallery"
              className="inline-block px-8 py-4 bg-navy font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-navy-light transition-colors duration-300"
            >
              View Ceremony Photos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GraduationSection;
