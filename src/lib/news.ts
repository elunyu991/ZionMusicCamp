import enrollmentImg from "@/assets/photos/FB_IMG_1723887802364.jpg";
import feesImg from "@/assets/photos/DSC_1380.jpg";
import graduationImg from "@/assets/photos/DSC_1406.jpg";
import admissionImg from "@/assets/photos/DSC_1382.jpg";
import leadershipImg from "@/assets/photos/DSC_1368.jpg";
import mottoImg from "@/assets/photos/IMG_20231203_164311_460.jpg";

export type NewsArticle = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  content: string[];
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "enrollment-open-2026",
    title: "Zion Music School: Now Open for Enrollment",
    category: "Announcement",
    date: "January 12, 2026",
    excerpt:
      "Zion Music School is now open for enrollment at all our training centers — Kichinjagi, Ocero, Mbale, and Agama. Join us and discover the joy of music.",
    image: enrollmentImg,
    imageAlt: "Children's choir in uniform",
    content: [
      "Zion Music School has long been a trusted place for nurturing musical talent and creativity. With a proud history of training learners at different levels, the school continues to provide a supportive environment where students develop their skills, grow in confidence, and discover the joy of music.",
      "Our commitment remains to inspire excellence and build a vibrant community through the power of music. We warmly invite individuals, families, and communities to join us and be part of this exciting journey. Zion Music School is committed to providing quality training and to fostering a culture of music that enriches lives and strengthens communities.",
      "For inquiries, registration, or further information, please contact our coordinators at the following centers: Kichinjagi Main — 0786 587 991, Ocero — 0778 085 896, Mbale — 0774 916 061, and Agama Center Church — 0781 423 862.",
      "We look forward to welcoming you to Zion Music School!",
    ],
  },
  {
    slug: "2026-fee-structure",
    title: "2026 Fee Structure & Requirements Announced",
    category: "Fees",
    date: "January 8, 2026",
    excerpt:
      "Piano, guitar, vocals, drums, saxophone, and more — see the full 2026 fee structure for instrument and vocal training programs at Zion Music Camp.",
    image: feesImg,
    imageAlt: "Graduate holding a certificate",
    content: [
      "Zion Music Camp Soroti has released its 2026 fee structure for all instrument and vocal training programs. Every program includes practical instruction, mentoring, and performance opportunities, and tuition covers the full three-month training term.",
      "Instrument and vocal training fees are as follows: Piano Lessons — UGX 300,000; Acoustic Guitar — UGX 300,000; Bass Guitar — UGX 330,000; Electric Guitar — UGX 380,000; Vocal Training — UGX 380,000; Saxophone — UGX 600,000; Drum Kits — UGX 400,000; and Violin — UGX 380,000.",
      "In addition to tuition, every new student completes registration with an Admission Letter (UGX 10,000), Club T-Shirt (UGX 30,000), School ID (UGX 10,000), and Development Fee (UGX 20,000).",
      "Payment can be made via MTN Mobile Money or cash at the campus office (Monday–Friday, 9 AM – 4 PM). Students may also request to pay in two installments — the first half during registration and the second towards the end of the program. Receipts are issued for all payments.",
    ],
  },
  {
    slug: "graduation-december-2025",
    title: "Graduation Ceremony Set for December 21 at P.A.G. Agama",
    category: "Events",
    date: "December 5, 2025",
    excerpt:
      "The management of Zion Music Camp invites the whole church family to the annual graduation ceremony at P.A.G. Agama Assembly Church — 11:00 AM to 3:00 PM.",
    image: graduationImg,
    imageAlt: "The graduating class in gowns",
    content: [
      "The management of Zion Music Camp is pleased to announce the upcoming graduation ceremony, taking place at P.A.G. Agama Assembly Church on 21st December 2025. The program begins at 11:00 AM and runs until 3:00 PM at the church premises.",
      "Every year, our camp comes together to celebrate graduates — students who started with a single lesson and finished on the stage, certificates in hand and music in their hearts. It is the proudest moment of our calendar, and we would love for you to be part of it.",
      "In a letter addressed to Rev. Stanly Ocen of the Pentecostal Assembly of God Agama Assembly Church, Soroti City, the camp wrote: \"The management of Zion Music Camp is writing to inform you and the whole entire church of the upcoming graduation... Your presence and participation would gladly be appreciated.\"",
      "We warmly invite families, friends, churches, and the entire community of Soroti to join us in celebrating our graduates.",
    ],
  },
  {
    slug: "admission-confirmations-issued",
    title: "Admission Confirmations Being Issued for the Certificate Program",
    category: "Admissions",
    date: "November 18, 2025",
    excerpt:
      "Successful applicants are receiving their admission confirmations for the Certificate in Contemporary Music Practice — a 3-month program starting at Kichinjagi.",
    image: admissionImg,
    imageAlt: "Certificate presentation moment",
    content: [
      "Zion Music Camp has begun issuing admission confirmations to students offered a place in the Certificate in Contemporary Music Practice. The flagship program is designed to develop technical skills, musical creativity, and performance confidence across a range of styles including gospel, Lingala, and modern praise accompaniment.",
      "Students receive hands-on training in keyboard, guitars, drum kits, vocal techniques, and digital music tools. The program runs for three months, with classes every Thursday and Saturday from 1:00 PM to 3:30 PM at Kichinjagi, behind Erimu's College.",
      "The only requirements are a T-shirt, a notebook, and enthusiasm! To confirm their place, admitted students complete registration via mobile money or at the campus office, and upon registration receive their welcome kit and class schedule.",
      "As the admission letter reminds every new student: \"We are excited to walk this musical journey with you at Zion Music Camp — we believe every note you play is a step toward your purpose.\"",
    ],
  },
  {
    slug: "meet-our-leadership",
    title: "Meet Our Leadership: Aaron Elunyu & Kai Isaiah Apwodu",
    category: "Camp Life",
    date: "October 30, 2025",
    excerpt:
      "Every student at Zion Music Camp is guided by a leadership team devoted to their growth — meet the people behind the camp.",
    image: leadershipImg,
    imageAlt: "Guest speaker at the ceremony podium",
    content: [
      "Behind every graduation gown, certificate, and standing ovation at Zion Music Camp is a leadership team devoted to the growth of every learner. The camp is led by Chief Leader Kai Isaiah Apwodu and Cooperate Aaron Elunyu, who work together to keep the camp's vision alive.",
      "Students are welcomed into a family that values discipline and determination. The camp's confirmation letter outlines the simple rules every learner agrees to: success lies in your hands; missing classes without communicating with the tutor or leader does not help the learner; be the first caretaker of what you use; and any damage leads to payment or charge.",
      "Every student must remain focused and determined. As the confirmation letter states: \"I have agreed to abide by the rules stipulated by Zion Music Camp in order to achieve my goals.\"",
      "The camp thanks every student and family for agreeing to the rules and regulations, and for choosing to be part of Zion Music Camp.",
    ],
  },
  {
    slug: "arise-shine-vision-mission",
    title: "Arise Shine: Our Motto, Vision, and Mission",
    category: "About",
    date: "October 12, 2025",
    excerpt:
      "Zion Music Camp is a faith-based music institute nurturing young Christians through music education, talent development, and spiritual formation.",
    image: mottoImg,
    imageAlt: "Live stage performance under the lights",
    content: [
      "Zion Music Camp is a faith-based music institute located in Soroti, Uganda, dedicated to nurturing young Christian children and youth through music education, talent development, and spiritual formation. Founded with a vision to raise a generation of Christ-centred artists and worship leaders, the camp blends musical excellence with gospel ministry to transform lives and communities.",
      "Our motto is simple: Arise Shine. Our vision is to nurture and empower young Christian children by developing their God-given talents. Our mission is to ignite the flame of Christ and guide the nation to encounter the transformative power of God through music and talent development.",
      "The camp operates under the fellowship of the Pentecostal Assembly of God (P.A.G.) — Agama Assembly Church, Soroti City — and runs training centers in Kichinjagi, Ocero, Mbale, and Agama. Facilities include rehearsal spaces, musical instruments, and outdoor venues suitable for seasonal camps and worship events.",
      "Whether it is your first lesson or your graduation day, every note you play is a step toward your purpose. Arise Shine!",
    ],
  },
];

export const newsCategories = ["All", "Announcement", "Admissions", "Events", "Fees", "Camp Life", "About"];

export function getArticle(slug: string): NewsArticle | undefined {
  return newsArticles.find((a) => a.slug === slug);
}
