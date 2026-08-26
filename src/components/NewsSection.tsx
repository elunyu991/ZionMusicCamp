import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { newsArticles } from "@/lib/news";

const NewsSection = () => {
  const latest = newsArticles.slice(0, 3);

  return (
    <section id="news" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
              Stay Updated
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary">
              Latest News
            </h2>
            <div className="w-20 h-1 bg-gold mt-6 rounded-full" />
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wider text-gold-dark hover:text-primary transition-colors"
          >
            View All News
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {latest.map((article) => (
            <Link
              key={article.slug}
              to={`/news/${article.slug}`}
              className="group bg-card rounded-xl overflow-hidden shadow-sm border border-border hover-lift"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                <span className="absolute top-4 left-4 font-heading text-xs tracking-wider uppercase text-navy bg-gold px-3 py-1 rounded-full">
                  {article.category}
                </span>
              </div>
              <div className="p-6">
                <p className="flex items-center gap-2 font-body text-xs text-muted-foreground mb-3">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  {article.date}
                </p>
                <h3 className="font-heading text-lg font-bold text-primary mb-3 group-hover:text-gold-dark transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
