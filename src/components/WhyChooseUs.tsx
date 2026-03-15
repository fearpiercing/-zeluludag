import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function WhyChooseUs() {
  const features = [
    {
      title: "İleri Teknoloji Altyapısı",
      description: "3D volumetrik tomografi ve dijital ölçü sistemleri ile sıfır hata payı."
    },
    {
      title: "Ağrısız Tedavi Protokolleri",
      description: "Modern anestezi teknikleri ve konfor odaklı yaklaşım ile stressiz bir deneyim."
    },
    {
      title: "Uzman Hekim Kadrosu",
      description: "Her biri kendi alanında uzmanlaşmış, sürekli eğitime önem veren tecrübeli kadro."
    },
    {
      title: "Premium Klinik Ortamı",
      description: "Sterilizasyonun en üst düzeyde tutulduğu, ferah ve lüks mimari tasarım."
    },
    {
      title: "Şeffaf Fiyatlandırma",
      description: "Sürpriz maliyetler olmadan, tedavi öncesi net ve anlaşılır planlama."
    },
    {
      title: "Kişiselleştirilmiş Yaklaşım",
      description: "Her hastanın anatomisine ve estetik beklentisine özel gülüş tasarımı."
    }
  ];

  return (
    <section id="neden-biz" className="py-24 bg-surface-950 text-white overflow-hidden relative">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-600/30 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-600/20 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-semibold text-brand-400 uppercase tracking-wider mb-3">
              Farkımız
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6">
              Neden Özel Uludağ Diş'i Tercih Etmelisiniz?
            </h3>
            <p className="text-surface-300 text-lg mb-8 max-w-lg">
              Sıradan bir diş kliniği değil, sağlığınızı ve estetiğinizi en üst düzeyde önemseyen kurumsal bir sağlık partneriyiz.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-brand-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-surface-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[2.5rem] overflow-hidden border border-white/10 relative">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800&h=800"
                alt="Modern Clinic Interior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-surface-950/80 via-transparent to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 glass-panel-dark rounded-2xl p-6 max-w-[240px]">
                <div className="text-4xl font-display font-bold text-white mb-2">15+</div>
                <div className="text-sm text-surface-300">Yıllık kurumsal tecrübe ve binlerce başarılı vaka.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
