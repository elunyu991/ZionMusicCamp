import { Link } from "react-router-dom";
import { PlayCircle, Music4, Users, Mic2 } from "lucide-react";
import lessonVideo from "@/assets/photos/c9935a89a4e9b1903dc9f8767dff6a0c.mp4";
import posterImg from "@/assets/photos/FB_IMG_17080996431421804.jpg";

const bullets = [
  { icon: Music4, text: "One-on-one and group lessons on piano, guitar, vocals, and more." },
  { icon: Users, text: "Ensemble and band practice — learn to play with others from week one." },
  { icon: Mic2, text: "Live performance experience at concerts, church services, and events." },
];

const VideoSection = () => {
  return (
    <section id="events" className="section-padding bg-navy-gradient">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold mb-3">
            Music Lessons in Action
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-gold-light mb-6">
            See What We Do
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gold/20 bg-black">
            <video
              src={lessonVideo}
              poster={posterImg}
              controls
              preload="metadata"
              playsInline
              className="w-full aspect-video object-cover"
            />
          </div>

          <div>
            <p className="font-body text-base md:text-lg text-gold-light/80 leading-relaxed mb-6">
              Learning at Zion Music Camp is hands-on from day one. Whether it is
              a keyboard session, a full band rehearsal, or a live performance,
              our students learn by doing — and have fun doing it.
            </p>
            <div className="space-y-5 mb-8">
              {bullets.map((b) => (
                <div key={b.text} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-gold/15 flex items-center justify-center">
                    <b.icon className="w-5 h-5 text-gold" />
                  </div>
                  <p className="font-body text-gold-light/80 leading-relaxed pt-2.5">
                    {b.text}
                  </p>
                </div>
              ))}
            </div>
            <Link
              to="/apply"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gold font-heading font-semibold text-sm uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
            >
              <PlayCircle className="w-5 h-5" />
              Start Your Lessons
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
