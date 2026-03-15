import { motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';

export function Team() {
  const team = [
    {
      name: "Dr. Ahmet Yılmaz",
      role: "Kurucu & Çene Cerrahisi Uzmanı",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600&h=800",
      bio: "15 yıllık cerrahi tecrübesiyle implantoloji ve ileri cerrahi vakalarında uzman."
    },
    {
      name: "Dr. Ayşe Demir",
      role: "Estetik Diş Hekimi",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600&h=800",
      bio: "Gülüş tasarımı, porselen laminalar ve zirkonyum kaplamalarda estetik vizyon."
    },
    {
      name: "Uzm. Dr. Can Kaya",
      role: "Ortodonti Uzmanı",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600&h=800",
      bio: "Şeffaf plak tedavileri ve dijital ortodonti alanında uluslararası sertifikalı."
    },
    {
      name: "Uzm. Dr. Elif Şahin",
      role: "Pedodonti Uzmanı",
      image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=600&h=800",
      bio: "Çocuk psikolojisine uygun, korkusuz ve eğlenceli diş tedavisi uzmanı."
    }
  ];

  return (
    <section id="hekimlerimiz" className="py-24 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
            Uzman Kadromuz
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-surface-950 leading-tight mb-6">
            Sağlığınız İçin Bir Araya Gelen <br className="hidden md:block" />
            Elit Hekim Kadrosu
          </h3>
          <p className="text-surface-600 text-lg">
            Her biri kendi alanında uzmanlaşmış, ulusal ve uluslararası kongrelerde güncel tedavileri takip eden tecrübeli ekibimizle tanışın.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 relative bg-surface-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Social Links on Hover */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-600 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-600 transition-colors">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <div className="text-center">
                <h4 className="text-xl font-display font-bold text-surface-950 mb-1">
                  {member.name}
                </h4>
                <p className="text-brand-600 font-medium text-sm mb-3">
                  {member.role}
                </p>
                <p className="text-surface-500 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
