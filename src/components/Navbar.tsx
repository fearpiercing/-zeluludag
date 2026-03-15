import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Calendar, ArrowRight } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tedaviler', href: '#tedaviler' },
    { name: 'Neden Biz?', href: '#neden-biz' },
    { name: 'Teknoloji', href: '#teknoloji' },
    { name: 'Hekimlerimiz', href: '#hekimlerimiz' },
    { name: 'S.S.S.', href: '#sss' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between rounded-2xl transition-all duration-300 ${
            isScrolled ? 'glass-panel px-6 py-3' : 'bg-transparent px-2 py-2'
          }`}>
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/20">
                <span className="text-white font-display font-bold text-lg leading-none">U</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-surface-950">
                Özel Uludağ <span className="text-brand-600">Diş</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-surface-600 hover:text-brand-600 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <a href="tel:+905555555555" className="flex items-center gap-2 text-sm font-medium text-surface-600 hover:text-brand-600 transition-colors">
                <Phone className="w-4 h-4" />
                <span>0224 555 55 55</span>
              </a>
              <a
                href="#randevu"
                className="group relative inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-surface-950 rounded-xl overflow-hidden transition-all hover:bg-surface-900 hover:shadow-lg hover:shadow-surface-950/20"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Calendar className="w-4 h-4" />
                <span>Randevu Al</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-surface-600 hover:text-brand-600 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-surface-50/95 backdrop-blur-xl pt-24 pb-6 px-4 flex flex-col md:hidden"
          >
            <nav className="flex flex-col gap-4 flex-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-display font-medium text-surface-900 py-2 border-b border-surface-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-4 mt-8">
              <a
                href="tel:+905555555555"
                className="flex items-center justify-center gap-2 px-6 py-4 text-lg font-medium text-surface-900 bg-white rounded-2xl border border-surface-200 shadow-sm"
              >
                <Phone className="w-5 h-5" />
                <span>0224 555 55 55</span>
              </a>
              <a
                href="#randevu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-6 py-4 text-lg font-medium text-white bg-brand-600 rounded-2xl shadow-lg shadow-brand-600/25"
              >
                <Calendar className="w-5 h-5" />
                <span>Hemen Randevu Al</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
