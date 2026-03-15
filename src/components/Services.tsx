import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Services() {
  const services = [
    {
      id: 'implant',
      title: 'İmplant Tedavisi',
      description: 'Eksik dişlerinizi, doğal diş kökünü taklit eden titanyum vidalarla ömür boyu güvenle tamamlayın.',
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600&h=400',
    },
    {
      id: 'estetik',
      title: 'Estetik Diş Hekimliği',
      description: 'Zirkonyum, e-max ve lamine kaplamalarla hayalinizdeki kusursuz gülüşe kavuşun.',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600&h=400',
    },
    {
      id: 'ortodonti',
      title: 'Ortodonti & Şeffaf Plak',
      description: 'Geleneksel teller veya dışarıdan görünmeyen şeffaf plaklarla diş çapraşıklıklarını giderin.',
      image: 'https://images.unsplash.com/photo-1513412803932-4fe218555e26?auto=format&fit=crop&q=80&w=600&h=400',
    },
    {
      id: 'beyazlatma',
      title: 'Diş Beyazlatma',
      description: 'Lazer teknolojisi ile tek seansta güvenli ve etkili bir şekilde daha beyaz dişlere sahip olun.',
      image: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?auto=format&fit=crop&q=80&w=600&h=400',
    },
    {
      id: 'pedodonti',
      title: 'Çocuk Diş Hekimliği',
      description: 'Çocuklar için özel tasarlanmış korkusuz ve eğlenceli tedavi yaklaşımları.',
      image: 'https://images.unsplash.com/photo-1534307671554-9a6d81f4d629?auto=format&fit=crop&q=80&w=600&h=400',
    },
    {
      id: 'kanal',
      title: 'Kanal Tedavisi',
      description: 'Gelişmiş döner alet sistemleri ile ağrısız ve tek seansta tamamlanan endodontik tedaviler.',
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=600&h=400',
    }
  ];

  return (
    <section id="tedaviler" className="py-24 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
              Uzmanlık Alanlarımız
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-surface-950 leading-tight">
              Modern Diş Hekimliğinin <br className="hidden md:block" />
              Tüm Olanakları
            </h3>
          </div>
          <p className="text-surface-600 max-w-md text-lg">
            Her hastamız için kişiselleştirilmiş, teknoloji odaklı ve konforlu tedavi protokolleri uyguluyoruz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-surface-100 hover:border-brand-200 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-500/5"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 via-surface-950/20 to-transparent opacity-60" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h4 className="text-2xl font-display font-bold text-white mb-2">
                  {service.title}
                </h4>
                <p className="text-surface-200 text-sm mb-6 line-clamp-2 opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {service.description}
                </p>
                <a
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-brand-300 transition-colors"
                >
                  <span>Detaylı Bilgi</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
