import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

export function Reviews() {
  const reviews = [
    {
      name: "Merve K.",
      role: "Gülüş Tasarımı Hastası",
      text: "Yıllardır ertelediğim diş tedavimi Uludağ Diş'in profesyonel ekibi sayesinde sıfır ağrıyla tamamladım. Klinik o kadar lüks ve temiz ki kendinizi bir otelde gibi hissediyorsunuz.",
      rating: 5
    },
    {
      name: "Burak Y.",
      role: "İmplant Hastası",
      text: "İmplant sürecinden çok korkuyordum ama Dr. Ahmet Bey'in detaylı açıklamaları ve kullanılan son teknoloji cihazlar sayesinde süreç çok rahat geçti. Kesinlikle tavsiye ederim.",
      rating: 5
    },
    {
      name: "Selin A.",
      role: "Ortodonti Hastası",
      text: "Şeffaf plak tedavim için tercih ettim. Sürecin başından sonuna kadar gösterilen ilgi, randevu sisteminin tıkır tıkır işlemesi gerçekten kurumsal bir vizyonun eseri.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-surface-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
            Hasta Deneyimleri
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-surface-950 leading-tight mb-6">
            Sözü Onlara Bırakıyoruz
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-surface-200 relative"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-brand-100" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>
              
              <p className="text-surface-600 leading-relaxed mb-8 relative z-10">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 font-bold font-display">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-surface-950">{review.name}</h4>
                  <p className="text-sm text-surface-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
