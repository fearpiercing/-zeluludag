import { motion } from 'motion/react';
import { Calendar, Phone } from 'lucide-react';

export function FinalCTA() {
  return (
    <section id="randevu" className="py-24 bg-surface-950 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-600/20 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-white uppercase tracking-wider">
              Yeni Hastalar Kabul Ediliyor
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-display font-bold text-white leading-tight mb-8">
            Gülüşünüzü Şansa <br className="hidden md:block" />
            Bırakmayın.
          </h2>
          
          <p className="text-xl text-surface-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Premium klinik ortamımızda, uzman hekim kadromuzla tanışmak ve size özel tedavi planınızı oluşturmak için ilk adımı atın.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="tel:+905555555555"
              className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-medium text-surface-950 bg-white rounded-2xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-white/20 hover:-translate-y-1"
            >
              <Phone className="w-5 h-5 text-brand-600" />
              <span>Hemen Arayın</span>
            </a>
            
            <a
              href="https://wa.me/905555555555"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-medium text-white bg-transparent border border-white/30 rounded-2xl transition-all hover:bg-white/10 hover:border-white/50 hover:-translate-y-1"
            >
              <Calendar className="w-5 h-5" />
              <span>WhatsApp Randevu</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
