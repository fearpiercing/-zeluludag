import { motion } from 'motion/react';
import { Star, ShieldCheck, Microchip, Users } from 'lucide-react';

export function TrustMetrics() {
  const metrics = [
    {
      icon: <Star className="w-6 h-6 text-brand-500" />,
      value: "4.9/5",
      label: "Google Değerlendirmesi",
    },
    {
      icon: <Users className="w-6 h-6 text-brand-500" />,
      value: "10.000+",
      label: "Mutlu Hasta",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-500" />,
      value: "Uzman",
      label: "Hekim Kadrosu",
    },
    {
      icon: <Microchip className="w-6 h-6 text-brand-500" />,
      value: "3D",
      label: "İleri Teknoloji Görüntüleme",
    }
  ];

  return (
    <section className="py-12 bg-white border-y border-surface-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-surface-100">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center px-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center mb-4">
                {metric.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-surface-950 mb-1">
                {metric.value}
              </h3>
              <p className="text-sm font-medium text-surface-500">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
