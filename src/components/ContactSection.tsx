import { MapPin, Phone, Mail, Clock, Landmark } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-gold-dark mb-3">
            Get In Touch
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            Contact Us
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 text-gold flex-shrink-0" />
              <div>
                <h4 className="font-heading font-semibold text-primary">Address</h4>
                <p className="font-body text-muted-foreground">Kichinjagi, Behind Erimu's College</p>
                <p className="font-body text-muted-foreground">P.O. Box 803, Soroti, Uganda</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="w-6 h-6 text-gold flex-shrink-0" />
              <div>
                <h4 className="font-heading font-semibold text-primary">Phone</h4>
                <p className="font-body text-muted-foreground">+256 (0) 778 085 896</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="w-6 h-6 text-gold flex-shrink-0" />
              <div>
                <h4 className="font-heading font-semibold text-primary">Email</h4>
                <p className="font-body text-muted-foreground">zionmusiccampsoroti@gmail.com</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="w-6 h-6 text-gold flex-shrink-0" />
              <div>
                <h4 className="font-heading font-semibold text-primary">Office Hours</h4>
                <p className="font-body text-muted-foreground">Mon – Fri: 9:00 AM – 4:00 PM</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Landmark className="w-6 h-6 text-gold flex-shrink-0" />
              <div>
                <h4 className="font-heading font-semibold text-primary">Registration Centers</h4>
                <p className="font-body text-muted-foreground">Kichinjagi Main: 0786 587 991</p>
                <p className="font-body text-muted-foreground">Ocero: 0778 085 896</p>
                <p className="font-body text-muted-foreground">Mbale: 0774 916 061</p>
                <p className="font-body text-muted-foreground">Agama Center Church: 0781 423 862</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-card font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-card font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-card font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-card font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
            />
            <button
              type="submit"
              className="w-full px-8 py-4 bg-navy font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-navy-light transition-colors duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
