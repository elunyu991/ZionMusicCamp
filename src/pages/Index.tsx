import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import HighlightsSection from "@/components/HighlightsSection";
import NewsSection from "@/components/NewsSection";
import VideoSection from "@/components/VideoSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import img1 from "@/assets/photos/DSC_1406.jpg";
import img2 from "@/assets/photos/IMG_20231203_164311_460.jpg";
import img3 from "@/assets/photos/IMG_20231203_184050_3.jpg";
import img4 from "@/assets/photos/DSC_1380.jpg";
import img5 from "@/assets/photos/FB_IMG_1723887802364.jpg";
import img6 from "@/assets/photos/DSC_1368.jpg";

const previewImages = [
  { src: img1, alt: "The graduating class in gowns" },
  { src: img2, alt: "Live stage performance under the lights" },
  { src: img3, alt: "Our band in full swing" },
  { src: img4, alt: "Graduate holding a certificate" },
  { src: img5, alt: "Children's choir in uniform" },
  { src: img6, alt: "Guest speaker at the ceremony podium" },
];

const Index = () => {
  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <NewsSection />
      <VideoSection />
      <TestimonialsSection />

      {/* Gallery preview */}
      <section id="gallery-preview" className="section-padding bg-navy-gradient">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold mb-3">
                Moments That Matter
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-gold-light">
                Life at Zion
              </h2>
              <div className="w-20 h-1 bg-gold mt-6 rounded-full" />
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wider text-gold hover:text-gold-light transition-colors"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {previewImages.map((img, i) => (
              <Link
                key={i}
                to="/gallery"
                className="group relative overflow-hidden rounded-xl aspect-[4/3]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-colors duration-300 flex items-end">
                  <p className="font-heading text-xs md:text-sm text-gold-light p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    {img.alt}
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

export default Index;
