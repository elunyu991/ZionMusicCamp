import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Parent",
    text: "Zion Music Camp transformed my daughter's relationship with music. The instructors are incredibly patient and talented. She now performs with confidence!",
  },
  {
    name: "David K.",
    role: "Band Student",
    text: "The band program here is outstanding. I came in barely knowing chords, and within a year I was performing at our annual graduation concert. Life-changing experience.",
  },
  {
    name: "Priya R.",
    role: "Vocal Student",
    text: "The vocal training at Zion gave me the technique and confidence I needed. The teachers truly care about each student's growth and artistic development.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
            What They Say
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            Testimonials
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card p-8 rounded-xl shadow-sm hover-lift border border-border"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-body text-muted-foreground leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-heading font-semibold text-primary">{t.name}</p>
                <p className="font-body text-sm text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
