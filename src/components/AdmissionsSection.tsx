import { Link } from "react-router-dom";
import { CheckCircle, Calendar, Clock, MapPin, Music4 } from "lucide-react";

const steps = [
  { step: "01", title: "Submit Application", description: "Fill out our application form with your details and musical background." },
  { step: "02", title: "Audition / Assessment", description: "Attend a friendly audition or assessment session with our instructors." },
  { step: "03", title: "Registration & Payment", description: "Complete registration — admission letter, club T-shirt, school ID, and development fee." },
  { step: "04", title: "Begin Your Journey", description: "Receive your welcome kit and class schedule, and start your training." },
];

const benefits = [
  "Christ-centred training in a nurturing environment",
  "All denominations and backgrounds welcome",
  "Scholarships available for deserving students",
  "Performance and outreach opportunities every semester",
  "Recognized certificates upon completion",
  "Flexible payment — pay in 2 installments",
];

const AdmissionsSection = () => {
  return (
    <section id="admissions" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
            Join Us
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            Admissions
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </div>

        {/* Program details */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-6 md:p-8 mb-16 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Music4 className="w-6 h-6 text-gold" />
            <h3 className="font-heading text-xl font-bold text-primary">
              Certificate in Contemporary Music Practice
            </h3>
          </div>
          <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
            Our flagship program develops your technical skills, musical
            creativity, and performance confidence across gospel, Lingala, and
            modern praise accompaniment — with hands-on training in keyboard,
            guitars, drum kits, vocal techniques, and digital music tools.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 bg-cream rounded-lg px-4 py-3">
              <Calendar className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <p className="font-heading text-xs font-bold text-primary uppercase tracking-wider">Duration</p>
                <p className="font-body text-sm text-muted-foreground">3 months</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-cream rounded-lg px-4 py-3">
              <Clock className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <p className="font-heading text-xs font-bold text-primary uppercase tracking-wider">Schedule</p>
                <p className="font-body text-sm text-muted-foreground">Thu &amp; Sat, 1:00 – 3:30 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-cream rounded-lg px-4 py-3">
              <MapPin className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <p className="font-heading text-xs font-bold text-primary uppercase tracking-wider">Venue</p>
                <p className="font-body text-sm text-muted-foreground">Kichinjagi, Soroti</p>
              </div>
            </div>
          </div>
          <p className="font-body text-sm text-muted-foreground mt-4 italic">
            Requirements: a T-shirt, a notebook, and enthusiasm!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Steps */}
          <div>
            <h3 className="font-heading text-xl font-bold text-primary mb-8">
              How to Apply
            </h3>
            <div className="space-y-6">
              {steps.map((s) => (
                <div key={s.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                    <span className="font-heading text-sm font-bold text-navy">{s.step}</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-primary">{s.title}</h4>
                    <p className="font-body text-sm text-muted-foreground mt-1">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="font-heading text-xl font-bold text-primary mb-8">
              Why Choose Zion Music Camp
            </h3>
            <div className="space-y-4">
              {benefits.map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <p className="font-body text-muted-foreground">{b}</p>
                </div>
              ))}
            </div>
            <Link
              to="/apply"
              className="inline-block mt-8 px-8 py-4 bg-navy font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-navy-light transition-colors duration-300"
            >
              Start Your Application
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsSection;
