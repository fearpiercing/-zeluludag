import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "İmplant tedavisi ne kadar sürer ve ağrılı mıdır?",
      answer: "İmplant yerleştirme işlemi lokal anestezi altında yapıldığından tamamen ağrısızdır. İşlem süresi tek implant için ortalama 15-20 dakikadır. Kemikle kaynaşma süreci ise 2-3 ay sürer."
    },
    {
      question: "Diş beyazlatma işlemi dişlere zarar verir mi?",
      answer: "Klinik ortamında, uzman hekim kontrolünde yapılan lazerli diş beyazlatma işlemi diş minesine kesinlikle zarar vermez. Sadece geçici bir hassasiyet oluşabilir."
    },
    {
      question: "Şeffaf plak tedavisi (Invisalign) kimler için uygundur?",
      answer: "Hafif ve orta dereceli diş çapraşıklığı olan, estetik kaygısı taşıyan yetişkin ve gençler için idealdir. Detaylı muayene sonrası uygunluk belirlenir."
    },
    {
      question: "Çocukların ilk diş hekimi muayenesi ne zaman olmalıdır?",
      answer: "İlk süt dişinin sürmesinden itibaren (genellikle 6. ay) veya en geç 1 yaşına kadar ilk diş hekimi muayenesi önerilmektedir."
    },
    {
      question: "Randevu süreci nasıl işliyor?",
      answer: "Web sitemiz üzerinden, WhatsApp hattımızdan veya telefonla randevu alabilirsiniz. İlk muayenede detaylı röntgen çekimi ve tedavi planlaması yapılır."
    }
  ];

  return (
    <section id="sss" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
            Sıkça Sorulan Sorular
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-surface-950 leading-tight mb-6">
            Aklınızdaki Sorulara <br />
            Net Cevaplar
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border border-surface-200 rounded-2xl overflow-hidden bg-surface-50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-bold text-surface-950 pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-surface-500 transition-transform duration-300 shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-surface-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
