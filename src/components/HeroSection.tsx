import { Link } from "react-router-dom";
import heroBg from "@/assets/photos/IMG_20231203_164311_460.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-navy/70" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-up">
        <p className="font-heading text-sm md:text-base tracking-[0.3em] uppercase text-gold mb-4">
          Arise Shine · Soroti, Uganda
        </p>
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
          <span className="text-gradient-gold">Unleash Your</span>
          <br />
          <span className="text-gold-light">Musical Potential</span>
        </h1>
        <p className="font-body text-base md:text-lg text-gold-light/80 max-w-2xl mx-auto mb-8">
          Welcome to Zion Music Camp — a faith-based music institute nurturing
          young Christians through music education, talent development, and
          spiritual formation. From first lessons to graduation day, every note
          is a step toward your purpose.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/apply"
            className="inline-block px-8 py-4 bg-gold font-heading font-semibold text-sm uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
          >
            Apply Now
          </Link>
          <Link
            to="/programs"
            className="inline-block px-8 py-4 border-2 border-gold font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-gold/10 transition-colors duration-300"
          >
            Explore Programs
          </Link>
        </div>
      </div>

      <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-gold rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
