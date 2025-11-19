import { Link } from "react-router-dom";
import Logo from "../assets/Logo.png";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-12">

        {/* Logo + About */}
        <div>
          <div className="flex items-center gap-3">
            <img src={Logo} alt="Firm Logo" className="w-12 h-12 object-contain" />
            <div>
              <h3 className="font-bold text-xl text-white">Bhalchandra Nerker & Associates</h3>
              <p className="text-sm text-slate-400 text-white">Chartered Accountants</p>
            </div>
          </div>

          <p className="mt-4 text-slate-300 text-sm leading-relaxed">
            We provide tax, audit, GST, compliance and corporate advisory services with
            a commitment to accuracy, transparency, and confidentiality.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Quick Links</h4>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Contact</h4>
          <p className="text-slate-300 text-sm">📍 Pune, Maharashtra</p>
          <p className="text-slate-300 text-sm">📞 +91 98765 43210</p>
          <p className="text-slate-300 text-sm">✉️ info@bnassociates.com</p>
        </div>

      </div>

      <div className="mt-10 text-center text-slate-500 text-xs border-t border-slate-800 pt-6">
        © {new Date().getFullYear()} Bhalchandra Nerker & Associates — All Rights Reserved.
      </div>
    </footer>
  );
}
