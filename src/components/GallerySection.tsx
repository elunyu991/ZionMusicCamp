import dsc1365 from "@/assets/photos/DSC_1365.jpg";
import dsc1368 from "@/assets/photos/DSC_1368.jpg";
import dsc1369 from "@/assets/photos/DSC_1369.jpg";
import dsc1371 from "@/assets/photos/DSC_1371.jpg";
import dsc1372 from "@/assets/photos/DSC_1372.jpg";
import dsc1380 from "@/assets/photos/DSC_1380.jpg";
import dsc1382 from "@/assets/photos/DSC_1382.jpg";
import dsc1384 from "@/assets/photos/DSC_1384.jpg";
import dsc1386 from "@/assets/photos/DSC_1386.jpg";
import dsc1390 from "@/assets/photos/DSC_1390.jpg";
import dsc1392 from "@/assets/photos/DSC_1392.jpg";
import dsc1395 from "@/assets/photos/DSC_1395.jpg";
import dsc1406 from "@/assets/photos/DSC_1406.jpg";
import dsc1407 from "@/assets/photos/DSC_1407.jpg";
import fb1 from "@/assets/photos/FB_IMG_17080996431421804.jpg";
import fb2 from "@/assets/photos/FB_IMG_1723887751085.jpg";
import fb3 from "@/assets/photos/FB_IMG_1723887802364.jpg";
import imgStage from "@/assets/photos/IMG_20231203_164311_460.jpg";
import imgKeyboard from "@/assets/photos/IMG_20231203_183445_6.jpg";
import imgBand from "@/assets/photos/IMG_20231203_184050_3.jpg";
import imgBand2 from "@/assets/photos/IMG_20231203_184053_7.jpg";
import imgDance from "@/assets/photos/IMG_20231203_184246_5.jpg";
import imgScreenshot from "@/assets/photos/Screenshot_20240817-124704_Facebook.jpg";
import imgMg1 from "@/assets/photos/_MG_0108.jpg";
import imgMg2 from "@/assets/photos/_MG_0110.jpg";
import imgGraphic from "@/assets/photos/475f907fa7da836bdd350db178b0cce3.jpg";

const groups = [
  {
    title: "Graduation & Awards",
    images: [
      { src: dsc1365, alt: "Opening address at our graduation ceremony" },
      { src: dsc1368, alt: "Guest speaker at the ceremony podium" },
      { src: dsc1369, alt: "The ceremony stage with floral decorations" },
      { src: dsc1371, alt: "Ceremony officials standing together" },
      { src: dsc1372, alt: "Graduate receiving an award on stage" },
      { src: dsc1380, alt: "Graduate holding a certificate" },
      { src: dsc1382, alt: "Certificate presentation moment" },
      { src: dsc1384, alt: "Graduate with presented certificate" },
      { src: dsc1386, alt: "Graduates with their certificates" },
      { src: dsc1390, alt: "Certificate award moment" },
      { src: dsc1392, alt: "Proud graduates with certificates" },
      { src: dsc1395, alt: "Graduates and families at the reception" },
      { src: dsc1406, alt: "The graduating class in gowns" },
      { src: dsc1407, alt: "Our full graduating class" },
    ],
  },
  {
    title: "Music & Ministry",
    images: [
      { src: imgStage, alt: "Live stage performance under the lights" },
      { src: imgKeyboard, alt: "Keyboard player in rehearsal" },
      { src: imgBand, alt: "Our band in full swing" },
      { src: imgBand2, alt: "Band session — guitars and drums" },
      { src: imgDance, alt: "Dancers performing on stage" },
      { src: fb1, alt: "Music group outdoors with instruments" },
      { src: fb2, alt: "A gathering of our community" },
      { src: fb3, alt: "Children's choir in uniform" },
      { src: imgMg1, alt: "Relaxed moment together" },
      { src: imgMg2, alt: "Portrait in traditional attire" },
    ],
  },
  {
    title: "Announcements",
    images: [
      { src: imgScreenshot, alt: "Planning our next event" },
      { src: imgGraphic, alt: "Zion Music Camp announcement graphic" },
    ],
  },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="section-padding bg-navy-gradient">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold mb-3">
            Moments That Matter
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-gold-light mb-6">
            Gallery
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </div>

        {groups.map((group) => (
          <div key={group.title} className="mb-14 last:mb-0">
            <h3 className="font-heading text-lg md:text-xl font-bold text-gold mb-6">
              {group.title}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {group.images.map((img, i) => (
                <div
                  key={i}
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
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
