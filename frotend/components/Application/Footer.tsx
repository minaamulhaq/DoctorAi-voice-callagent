import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f111d] text-gray-300 py-10  border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* About */}
        <div>
          <h3 className="font-bold text-xl text-indigo-400 mb-3">
            Doctor AI
          </h3>
          <p className="text-slate-400 leading-relaxed">
            Smart healthcare solutions. Book appointments with top doctors
            quickly and easily.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-xl text-indigo-400 mb-3">
            Contact
          </h3>
          <ul className="space-y-2 text-slate-400">
            <li className="flex items-center gap-2 hover:text-white transition">
              <MapPin className="w-4 h-4 text-indigo-400" />
              Karachi, Pakistan
            </li>
            <li className="flex items-center gap-2 hover:text-white transition">
              <Mail className="w-4 h-4 text-indigo-400" />
              support@doctorai.com
            </li>
            <li className="flex items-center gap-2 hover:text-white transition">
              <Phone className="w-4 h-4 text-indigo-400" />
              +92 300 1234567
            </li>
          </ul>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-bold text-xl text-indigo-400 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="text-slate-400 hover:text-white transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/doctors"
                className="text-slate-400 hover:text-white transition"
              >
                Doctors
              </Link>
            </li>
            <li>
              <Link
                href="/appointments"
                className="text-slate-400 hover:text-white transition"
              >
                Appointments
              </Link>
            </li>
            <li>
              <Link
                href="/login"
                className="text-slate-400 hover:text-white transition"
              >
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 text-center text-sm text-slate-500 border-t border-slate-800 pt-6">
        &copy; {new Date().getFullYear()}
        <span className="text-indigo-400 font-medium"> Doctor AI</span>.
        All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
