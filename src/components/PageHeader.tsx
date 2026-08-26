import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

const PageHeader = ({ eyebrow, title, subtitle }: PageHeaderProps) => {
  return (
    <section className="relative bg-navy-gradient pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-navy/60" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center animate-fade-up">
        <p className="font-heading text-sm tracking-[0.3em] uppercase text-gold mb-4">
          {eyebrow}
        </p>
        <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-gold-light mb-5">
          {title}
        </h1>
        <p className="font-body text-base md:text-lg text-gold-light/80 max-w-2xl mx-auto">
          {subtitle}
        </p>
        <nav className="flex items-center justify-center gap-2 mt-6 font-body text-sm text-gold-light/60">
          <Link to="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gold">{title}</span>
        </nav>
      </div>
    </section>
  );
};

export default PageHeader;
