import { Link } from "react-router-dom";
import { Smartphone, Banknote, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FeesSection from "@/components/FeesSection";

const channels = [
  {
    icon: Smartphone,
    title: "MTN Mobile Money",
    text: "Pay securely via MTN Mobile Money to +256 (0) 778 085 896. Send your payment confirmation with your name and program via WhatsApp or email.",
  },
  {
    icon: Banknote,
    title: "Cash at Campus",
    text: "Visit our campus office at Kichinjagi, behind Erimu's College, Monday to Friday, 9 AM – 4 PM. Receipts are issued for all payments.",
  },
  {
    icon: ArrowRight,
    title: "Two Installments",
    text: "Students may request to pay in 2 installments — the first half during registration and the second towards the end of the program.",
  },
];

const Fees = () => {
  return (
    <>
      <PageHeader
        eyebrow="Zion Music Camp Soroti · 2026"
        title="Fees & Registration"
        subtitle="Transparent fees for all instrument and vocal training programs — including registration requirements and flexible payment options."
      />
      <FeesSection />

      {/* Payment channels */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
              How to Pay
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
              Payment Channels
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {channels.map((c) => (
              <div
                key={c.title}
                className="bg-card p-8 rounded-xl shadow-sm border border-border hover-lift"
              >
                <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center mb-5">
                  <c.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading text-lg font-bold text-primary mb-3">
                  {c.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {c.text}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-navy-gradient rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <p className="font-heading text-xl md:text-2xl font-bold text-gold-light max-w-xl">
              Need help calculating your fees or ready to register?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <Link
                to="/payments"
                className="px-8 py-4 bg-gold font-heading font-semibold text-sm uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
              >
                Payments Guide
              </Link>
              <Link
                to="/apply"
                className="px-8 py-4 border-2 border-gold font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-gold/10 transition-colors duration-300"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Fees;
