import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Wrench } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-900 industrial-border rounded-lg p-6 lg:p-10 text-zinc-400 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
        
        <div className="md:col-span-5">
          <Link to="/" className="flex items-center gap-3 mb-6 group w-fit">
            <div className="h-12 md:h-14 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105">
              <img src="/logo.png" alt="TruckTyre" className="h-full w-auto object-contain rounded" />
            </div>
          </Link>
          <p className="text-xs leading-relaxed max-w-sm">
            Kvaliteetne mootorsõidukite remont ja hooldus professionaalse meeskonna poolt. Usaldusväärne partner rasketehnika erilahendustes alates 2026. aastast.
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-800 pb-2 mb-4">Kiirlingid</h3>
          <ul className="space-y-3 test-sm font-semibold text-xs tracking-wider uppercase">
            <li><Link to="/" className="hover:text-[#F97316] transition-colors">Avaleht</Link></li>
            <li><Link to="/services" className="hover:text-[#F97316] transition-colors">Hinnakiri</Link></li>
            <li><Link to="/contact" className="hover:text-[#F97316] transition-colors">Kontakt</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-800 pb-2 mb-4">Kontaktinfo</h3>
          <ul className="space-y-4 text-xs font-medium">
            <li className="flex items-center gap-3">
              <div>
                <Phone size={16} className="text-[#F97316]" />
              </div>
              <span>+372 5353 1000</span>
            </li>
             <li className="flex items-center gap-3">
              <div>
                <Mail size={16} className="text-[#F97316]" />
              </div>
              <span>Info@trucktyre.ee</span>
            </li>
          </ul>
        </div>

      </div>
      <div className="mt-10 pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-center gap-4 text-[10px] text-zinc-500 uppercase tracking-widest font-semibold text-center">
        <p>TRUCKTYRE OÜ &copy; {new Date().getFullYear()} | Kõik õigused kaitstud</p>
      </div>
    </footer>
  );
}
