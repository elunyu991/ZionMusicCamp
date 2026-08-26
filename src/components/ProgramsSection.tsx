import { Sparkles, Guitar, Compass, BookOpen, GraduationCap, HeartHandshake } from "lucide-react";
import kidsImg from "@/assets/photos/FB_IMG_1723887802364.jpg";
import bandImg from "@/assets/photos/IMG_20231203_184050_3.jpg";
import workshopImg from "@/assets/photos/FB_IMG_17080996431421804.jpg";
import seminarImg from "@/assets/photos/DSC_1368.jpg";
import certImg from "@/assets/photos/DSC_1380.jpg";
import scholarImg from "@/assets/photos/DSC_1382.jpg";

const programs = [
  {
    icon: Sparkles,
    image: kidsImg,
    alt: "Children's choir in uniform",
    title: "Children's Music Camp",
    description: "Seasonal immersive camp focused on music, worship, and creative expression for our youngest members.",
    tag: "Ages 6–12",
  },
  {
    icon: Guitar,
    image: bandImg,
    alt: "Our band playing guitars",
    title: "Gospel Band Training",
    description: "Instrumental and vocal coaching for band members and worship leaders, from rhythm to full ensemble.",
    tag: "All Levels",
  },
  {
    icon: Compass,
    image: workshopImg,
    alt: "Talent discovery workshop with instruments",
    title: "Talent Discovery Workshops",
    description: "Outreach events in schools and churches to identify and nurture hidden musical talent.",
    tag: "Schools & Churches",
  },
  {
    icon: BookOpen,
    image: seminarImg,
    alt: "Speaker at a faith and music seminar",
    title: "Faith & Music Seminars",
    description: "Biblical foundations of music ministry and Christian leadership for aspiring gospel artists.",
    tag: "All Ages",
  },
  {
    icon: GraduationCap,
    image: certImg,
    alt: "Graduate holding a certificate",
    title: "Certificate in Contemporary Music Practice",
    description: "Our flagship 3-month program — keyboard, guitars, drums, vocals, and digital tools in gospel, Lingala, and modern praise styles.",
    tag: "3 Months",
  },
  {
    icon: HeartHandshake,
    image: scholarImg,
    alt: "Scholarship handshake at graduation",
    title: "Scholarships",
    description: "We offer scholarships to potential students so their gifts are built and nurtured through quality training.",
    tag: "Apply Now",
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="section-padding bg-navy-gradient">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold mb-3">
            What We Offer
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-gold-light mb-6">
            Our Programs
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className="group bg-navy-light/50 backdrop-blur-sm border border-gold/10 rounded-xl overflow-hidden hover-lift hover:border-gold/30 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gold/20 backdrop-blur-sm flex items-center justify-center">
                    <program.icon className="w-5 h-5 text-gold" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-gold-light mb-3">
                  {program.title}
                </h3>
                <p className="font-body text-sm text-gold-light/60 leading-relaxed mb-4">
                  {program.description}
                </p>
                <span className="inline-block font-heading text-xs tracking-wider uppercase text-gold bg-gold/10 px-3 py-1 rounded-full">
                  {program.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
