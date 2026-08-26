import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { newsArticles, newsCategories } from "@/lib/news";

const News = () => {
  const [category, setCategory] = useState("All");
  const filtered =
    category === "All"
      ? newsArticles
      : newsArticles.filter((a) => a.category === category);

  return (
    <>
      <PageHeader
        eyebrow="Stay Updated"
        title="News & Updates"
        subtitle="Announcements, events, and stories from Zion Music Camp — enrollment news, graduations, and everything in between."
      />

      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          {/* Category filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-14">
            {newsCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-5 py-2.5 rounded-full font-heading text-xs md:text-sm uppercase tracking-wider transition-colors duration-300 ${
                  category === c
                    ? "bg-gold text-navy font-semibold"
                    : "bg-card border border-border text-muted-foreground hover:text-primary hover:border-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Featured first article */}
          {filtered.length > 0 && (
            <Link
              to={`/news/${filtered[0].slug}`}
              className="group grid md:grid-cols-2 gap-0 bg-card rounded-2xl overflow-hidden shadow-sm border border-border hover-lift mb-12"
            >
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img
                  src={filtered[0].image}
                  alt={filtered[0].imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 font-heading text-xs tracking-wider uppercase text-navy bg-gold px-3 py-1 rounded-full">
                  Featured
                </span>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <p className="flex items-center gap-2 font-body text-xs text-muted-foreground mb-3">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  {filtered[0].date} · {filtered[0].category}
                </p>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4 group-hover:text-gold-dark transition-colors leading-snug">
                  {filtered[0].title}
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  {filtered[0].excerpt}
                </p>
                <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wider text-gold-dark">
                  Read More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}

          {/* Rest of the articles */}
          <div className="grid md:grid-cols-3 gap-8">
            {filtered.slice(1).map((article) => (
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
    </>
  );
};

export default News;
