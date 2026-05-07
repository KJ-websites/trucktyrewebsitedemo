import { Link, useLocation } from 'react-router-dom';
import { Wrench, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useState, useEffect } from 'react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: 'Avaleht', path: '/' },
  { name: 'Teenused', path: '/services' },
  { name: 'Kontakt', path: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "flex items-center justify-between industrial-border p-4 bg-zinc-900 rounded-lg shadow-2xl relative z-50",
      )}
    >
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link to="/" className="flex items-center gap-3 group z-50">
            <div className="w-10 h-10 bg-[#F97316] rounded-md flex items-center justify-center font-bold text-black transition-colors hover:bg-orange-600">
              <Wrench size={20} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tighter text-white uppercase leading-none">TRUCKTYRE<span className="text-[#F97316]">.</span></h1>
              <p className="hidden md:block text-[10px] uppercase tracking-widest text-zinc-500 font-semibold mt-1">Professionaalne Remont & Hooldus</p>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-bold uppercase tracking-wider">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "relative transition-colors hover:text-orange-400 font-semibold",
                  isActive ? "text-[#F97316]" : "text-zinc-400"
                )}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#F97316]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-zinc-400 hover:text-white z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Info Area (Desktop) */}
        <div className="hidden md:block text-right">
          <p className="text-xs text-zinc-400 uppercase font-bold">Broneeri aeg</p>
          <p className="text-lg font-bold text-white leading-none mt-1">+372 555 1234</p>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute top-full left-0 right-0 mt-4 p-6 bg-zinc-900 industrial-border rounded-lg shadow-2xl flex flex-col gap-6 z-40"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-bold uppercase tracking-widest transition-colors",
                    location.pathname === link.path ? "text-[#F97316]" : "text-white hover:text-orange-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-zinc-800">
                <p className="text-xs text-zinc-400 uppercase font-bold mb-1">Broneeri aeg</p>
                <p className="text-xl font-bold text-white">+372 555 1234</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
