import { Music, Users, GraduationCap, MapPin } from "lucide-react";
import aboutImg from "@/assets/photos/DSC_1365.jpg";

const stats = [
  { icon: Music, label: "Instruments Taught", value: "8" },
  { icon: Users, label: "Students Aged", value: "6–25" },
  { icon: GraduationCap, label: "Month Programs", value: "3" },
  { icon: MapPin, label: "Training Centers", value: "4" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
            Our Story · Arise Shine
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            About Zion Music Camp
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-8 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              Zion Music Camp is a faith-based music institute in Soroti, Uganda,
              dedicated to nurturing young Christian children and youth through
              music education, talent development, and spiritual formation.
              Founded with a vision to raise a generation of Christ-centred
              artists and worship leaders, the camp blends musical excellence
              with gospel ministry to transform lives and communities.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              We operate under the fellowship of the Pentecostal Assembly of God
              (P.A.G.) — Agama Assembly Church, Soroti City — and run training
              centers in Kichinjagi, Ocero, Mbale, and Agama.
            </p>
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border mb-6">
              <p className="font-heading text-sm font-bold text-primary uppercase tracking-wider mb-3">
                Vision
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                To nurture and empower young Christian children by developing
                their God-given talents.
              </p>
              <p className="font-heading text-sm font-bold text-primary uppercase tracking-wider mb-3">
                Mission
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                To ignite the flame of Christ and guide the nation to encounter
                the transformative power of God through music and talent
                development.
              </p>
            </div>
          </div>

          <div>
            <div className="rounded-xl overflow-hidden shadow-lg mb-6 hover-lift">
              <img
                src={aboutImg}
                alt="Zion Music Camp graduation ceremony"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card p-6 rounded-xl text-center hover-lift shadow-sm"
                >
                  <stat.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                  <p className="font-heading text-2xl md:text-3xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
