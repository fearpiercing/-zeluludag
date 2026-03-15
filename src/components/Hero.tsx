import { motion } from 'motion/react';
import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-24 pb-12 overflow-hidden bg-surface-50">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-brand-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-surface-900/5 blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/dental-tech/1920/1080?blur=10')] opacity-5 mix-blend-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              <span className="text-xs font-semibold text-brand-700 uppercase tracking-wider">
                Bursa'nın Yeni Nesil Diş Kliniği
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
              Gülüşünüz İçin <br />
              <span className="text-gradient-brand">İleri Teknoloji,</span> <br />
              <span className="text-surface-900">Kusursuz Estetik.</span>
            </h1>

            <p className="text-lg sm:text-xl text-surface-600 mb-10 leading-relaxed max-w-xl">
              Özel Uludağ Diş, dünya standartlarında tıbbi donanımı ve uzman hekim kadrosuyla, size sadece bir tedavi değil, premium bir sağlık deneyimi sunar.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#randevu"
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-medium text-white bg-surface-950 rounded-2xl overflow-hidden transition-all hover:bg-surface-900 hover:shadow-xl hover:shadow-surface-950/20 hover:-translate-y-0.5"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Calendar className="w-5 h-5" />
                <span>Randevu Alın</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="https://wa.me/905555555555"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-medium text-surface-900 bg-white border border-surface-200 rounded-2xl transition-all hover:border-brand-200 hover:bg-brand-50 hover:shadow-md hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5 text-brand-600" />
                <span>WhatsApp'tan Sorun</span>
              </a>
            </div>
          </motion.div>

          {/* Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Main Image Container */}
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-surface-950/10">
              <div className="absolute inset-0 bg-surface-900/10 mix-blend-multiply z-10" />
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800&h=1000"
                alt="Premium Dental Care"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Glass Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 z-20 glass-panel rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-brand-600 font-bold text-lg">4.9</span>
                </div>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm font-medium text-surface-900">Google'da 500+ Mutlu Hasta</p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-surface-900/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
