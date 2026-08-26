import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { navItems, campInfo, trainingCenters } from "@/lib/camp";

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

const Footer = () => {
  return (
    <footer className="bg-navy text-gold-light">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Zion Music Camp" className="h-12 w-12" />
              <span className="font-heading font-bold text-lg text-gold">
                Zion Music Camp
              </span>
            </div>
            <p className="font-body text-sm text-gold-light/60 leading-relaxed mb-3">
              Empowering young Christians through music and talent. Arise Shine.
            </p>
            <p className="font-heading text-xs tracking-[0.2em] uppercase text-gold">
              Motto: Arise Shine
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navItems.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-gold-light/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-gold mb-4">Contact Info</h4>
            <div className="space-y-3 font-body text-sm text-gold-light/60">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                {campInfo.address}
              </p>
              <p className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                {campInfo.phone}
              </p>
              <p className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                {campInfo.email}
              </p>
            </div>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all duration-300"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Centers */}
          <div>
            <h4 className="font-heading font-bold text-gold mb-4">Training Centers</h4>
            <ul className="space-y-2 font-body text-sm text-gold-light/60">
              {trainingCenters.map((c) => (
                <li key={c.name}>
                  <p className="font-medium text-gold-light/80">{c.name}</p>
                  <p>{c.phone}</p>
                </li>
              ))}
            </ul>
            <Link
              to="/apply"
              className="inline-block mt-5 px-5 py-2.5 bg-gold font-heading font-semibold text-xs uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
            >
              Apply Online
            </Link>
          </div>
        </div>

        <div className="border-t border-gold/10 mt-12 pt-8 text-center">
          <p className="font-body text-xs text-gold-light/40">
            © {new Date().getFullYear()} Zion Music Camp, Soroti. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
