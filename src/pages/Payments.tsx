import { Link } from "react-router-dom";
import {
  Smartphone,
  Banknote,
  Receipt,
  CalendarClock,
  CheckCircle2,
  Wallet,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { campInfo, instrumentFees, registrationRequirements, leaders } from "@/lib/camp";

const momoSteps = [
  {
    title: "Dial *165# (MTN) or use your MoMo app",
    text: "Choose 'Send Money' and enter the number +256 778 085 896 (Zion Music Camp).",
  },
  {
    title: "Enter the amount",
    text: "Your program fee plus registration requirements (admission letter, club T-shirt, school ID, development fee).",
  },
  {
    title: "Confirm with your MoMo PIN",
    text: "You will receive a confirmation SMS from MTN.",
  },
  {
    title: "Send us your confirmation",
    text: "Forward the payment confirmation with the student's name and program via WhatsApp (+256 778 085 896) or email.",
  },
  {
    title: "Receive your receipt & welcome kit",
    text: "Upon registration, you'll receive your receipt, welcome kit, and class schedule.",
  },
];

const Payments = () => {
  return (
    <>
      <PageHeader
        eyebrow="Fees · 2026"
        title="Payments Guide"
        subtitle="Pay your fees securely via MTN Mobile Money or cash at our campus office. Receipts are issued for all payments."
      />

      {/* Fee summary */}
      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
              <div className="bg-navy px-6 py-4 flex items-center gap-3">
                <Wallet className="w-5 h-5 text-gold" />
                <h3 className="font-heading text-lg font-bold text-gold-light">
                  Instrument &amp; Vocal Training Fees (UGX)
                </h3>
              </div>
              <ul className="divide-y divide-border">
                {instrumentFees.map((row) => (
                  <li
                    key={row.instrument}
                    className="flex items-center justify-between px-6 py-3.5 hover:bg-muted/40 transition-colors"
                  >
                    <span className="font-body text-sm md:text-base text-foreground">
                      {row.instrument}
                    </span>
                    <span className="font-heading font-semibold text-primary">
                      UGX {row.fee}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-card rounded-xl shadow-sm border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Receipt className="w-5 h-5 text-gold" />
                  <h3 className="font-heading text-lg font-bold text-primary">
                    Registration Requirements (UGX)
                  </h3>
                </div>
                <ul className="space-y-3">
                  {registrationRequirements.map((r) => (
                    <li key={r.item} className="flex items-center justify-between">
                      <span className="font-body text-sm text-muted-foreground">{r.item}</span>
                      <span className="font-heading font-semibold text-primary text-sm">
                        UGX {r.fee}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card rounded-xl shadow-sm border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <CalendarClock className="w-5 h-5 text-gold" />
                  <h3 className="font-heading text-lg font-bold text-primary">
                    Flexible Payment
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <p className="font-body text-sm text-muted-foreground">
                      Pay in 2 installments — the first half during registration,
                      the second towards the end of the program.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <p className="font-body text-sm text-muted-foreground">
                      Cash payments accepted at campus office, Mon – Fri, 9 AM – 4 PM.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <p className="font-body text-sm text-muted-foreground">
                      Receipts are issued for all payments.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to pay */}
      <section className="section-padding bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
              Step by Step
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
              How to Pay via MTN Mobile Money
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {momoSteps.map((step, i) => (
              <div
                key={step.title}
                className="bg-card p-6 rounded-xl shadow-sm border border-border flex gap-4 hover-lift"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                  <span className="font-heading text-sm font-bold text-navy">{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-primary mb-1">{step.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-navy-gradient rounded-2xl p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <Smartphone className="w-6 h-6 text-gold" />
              <h3 className="font-heading text-xl font-bold text-gold-light">
                Pay to: +256 (0) 778 085 896 — Zion Music Camp
              </h3>
            </div>
            <p className="font-body text-gold-light/80 leading-relaxed mb-4">
              Payments are received by our leadership team:{" "}
              {leaders.map((l) => `${l.name} (${l.title})`).join(" and ")}.
              After paying, send your confirmation SMS with the student's name
              and program to{" "}
              <a
                href={`https://wa.me/${campInfo.phoneRaw.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="text-gold underline hover:text-gold-light"
              >
                WhatsApp +256 778 085 896
              </a>{" "}
              or email{" "}
              <a href={`mailto:${campInfo.email}`} className="text-gold underline hover:text-gold-light">
                {campInfo.email}
              </a>
              .
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link
                to="/apply"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gold font-heading font-semibold text-sm uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
              >
                Apply First, Then Pay
              </Link>
              <a
                href={`https://wa.me/${campInfo.phoneRaw.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-gold font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-gold/10 transition-colors duration-300"
              >
                <Banknote className="w-5 h-5" />
                Ask a Question on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Payments;
