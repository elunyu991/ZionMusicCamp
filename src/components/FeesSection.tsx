import { Link } from "react-router-dom";
import { Wallet, CreditCard, Receipt, CheckCircle2 } from "lucide-react";

const instrumentFees = [
  { instrument: "Piano Lessons", fee: "300,000" },
  { instrument: "Acoustic Guitar", fee: "300,000" },
  { instrument: "Bass Guitar", fee: "330,000" },
  { instrument: "Electric Guitar", fee: "380,000" },
  { instrument: "Vocal Training", fee: "380,000" },
  { instrument: "Saxophone", fee: "600,000" },
  { instrument: "Drum Kits", fee: "400,000" },
  { instrument: "Violin", fee: "380,000" },
];

const requirements = [
  { item: "Admission Letter", fee: "10,000" },
  { item: "Club T-Shirt", fee: "30,000" },
  { item: "School ID", fee: "10,000" },
  { item: "Development Fee", fee: "20,000" },
];

const paymentNotes = [
  "Pay via MTN Mobile Money or cash at our campus office (Mon–Fri, 9 AM – 4 PM).",
  "Students may pay in 2 installments — the first half at registration, the second towards the end of the program.",
  "Receipts are issued for all payments.",
  "All programs include practical instruction, mentoring, and performance opportunities.",
];

const FeesSection = () => {
  return (
    <section id="fees" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
            Zion Music Camp Soroti · 2026
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            Fees &amp; Registration
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-8 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Fee table */}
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

          {/* Registration & payment */}
          <div className="space-y-8">
            <div className="bg-card rounded-xl shadow-sm border border-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-5 h-5 text-gold" />
                <h3 className="font-heading text-lg font-bold text-primary">
                  Registration Requirements (UGX)
                </h3>
              </div>
              <ul className="space-y-3">
                {requirements.map((r) => (
                  <li key={r.item} className="flex items-center justify-between">
                    <span className="font-body text-sm text-muted-foreground">
                      {r.item}
                    </span>
                    <span className="font-heading font-semibold text-primary text-sm">
                      UGX {r.fee}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-sm border border-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <Receipt className="w-5 h-5 text-gold" />
                <h3 className="font-heading text-lg font-bold text-primary">
                  Payment &amp; What's Included
                </h3>
              </div>
              <ul className="space-y-3">
                {paymentNotes.map((note) => (
                  <li key={note} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      {note}
                    </p>
                  </li>
                ))}
              </ul>
              <Link
                to="/apply"
                className="inline-block mt-6 px-8 py-4 bg-navy font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-navy-light transition-colors duration-300"
              >
                Register Today
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeesSection;
