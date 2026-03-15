import { motion } from 'motion/react';

export function Technology() {
  return (
    <section id="teknoloji" className="py-24 bg-surface-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 translate-y-8">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400&h=500"
                  alt="3D Tomografi"
                  className="w-full h-64 object-cover rounded-3xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400&h=400"
                  alt="Dijital Ölçü"
                  className="w-full h-48 object-cover rounded-3xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400&h=400"
                  alt="Lazer Tedavisi"
                  className="w-full h-48 object-cover rounded-3xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1586773860418-d37222d8fce2?auto=format&fit=crop&q=80&w=400&h=500"
                  alt="Sterilizasyon"
                  className="w-full h-64 object-cover rounded-3xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            {/* Decorative blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-500/5 rounded-full blur-[80px] -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
              Klinik Donanımı
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-surface-950 leading-tight mb-6">
              Geleceğin Diş Hekimliği <br />
              Bugün Burada.
            </h3>
            <p className="text-surface-600 text-lg mb-8 leading-relaxed">
              Teşhis ve tedavi süreçlerinde hata payını sıfıra indiren, hasta konforunu maksimize eden en ileri dental teknolojileri kullanıyoruz.
            </p>

            <ul className="space-y-6">
              {[
                {
                  title: "3D Volumetrik Tomografi",
                  desc: "Çene kemiğinin 3 boyutlu analizi ile kusursuz implant planlaması."
                },
                {
                  title: "Dijital Ağız İçi Tarayıcı",
                  desc: "Mide bulantısı yapan geleneksel ölçü maddeleri yerine saniyeler içinde dijital ölçü."
                },
                {
                  title: "Dental Lazer Sistemleri",
                  desc: "Kanamasız, dikişsiz ve hızlı iyileşen yumuşak doku cerrahileri."
                }
              ].map((item, index) => (
                <li key={index} className="flex gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-surface-950 mb-1">{item.title}</h4>
                    <p className="text-surface-600 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
