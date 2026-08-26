import { Link, useParams } from "react-router-dom";
import { Calendar, ArrowLeft, Tag } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { getArticle, newsArticles } from "@/lib/news";

const NewsDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticle(slug) : undefined;

  if (!article) {
    return (
      <>
        <PageHeader eyebrow="News" title="Article Not Found" subtitle="The article you're looking for doesn't exist." />
        <section className="section-padding bg-cream text-center">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-navy-light transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to News
          </Link>
        </section>
      </>
    );
  }

  const related = newsArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        subtitle={article.excerpt}
      />

      <article className="section-padding bg-cream">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border mb-10">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-64 md:h-96 object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-8 font-body text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" />
              {article.date}
            </span>
            <span className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-gold" />
              {article.category}
            </span>
          </div>

          <div className="space-y-6 mb-12">
            {article.content.map((paragraph, i) => (
              <p
                key={i}
                className={`font-body leading-relaxed ${
                  i === 0
                    ? "text-lg md:text-xl text-primary font-medium first-letter:text-5xl first-letter:font-heading first-letter:font-bold first-letter:text-gold first-letter:mr-2 first-letter:float-left"
                    : "text-muted-foreground text-base md:text-lg"
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <Link
            to="/news"
            className="inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wider text-gold-dark hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All News
          </Link>
        </div>
      </article>

      {/* Related */}
      <section className="section-padding pt-0 bg-cream">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-8">
            More News
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((a) => (
              <Link
                key={a.slug}
                to={`/news/${a.slug}`}
                className="group bg-card rounded-xl overflow-hidden shadow-sm border border-border hover-lift"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute top-4 left-4 font-heading text-xs tracking-wider uppercase text-navy bg-gold px-3 py-1 rounded-full">
                    {a.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-base font-bold text-primary mb-2 group-hover:text-gold-dark transition-colors leading-snug">
                    {a.title}
                  </h3>
                  <p className="font-body text-xs text-muted-foreground">{a.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default NewsDetail;
