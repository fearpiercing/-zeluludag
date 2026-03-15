import { MapPin, Phone, Mail, Instagram, Facebook, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-surface-950 pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg leading-none">U</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Özel Uludağ <span className="text-brand-500">Diş</span>
              </span>
            </div>
            <p className="text-surface-400 text-sm leading-relaxed mb-6">
              Bursa Osmangazi'de, ileri teknoloji ve uzman kadroyla premium diş hekimliği hizmetleri sunan kurumsal sağlık partneriniz.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-surface-400 hover:bg-brand-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-surface-400 hover:bg-brand-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">İletişim</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+905555555555" className="flex items-start gap-3 text-surface-400 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>0224 555 55 55</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@uludagdis.com" className="flex items-start gap-3 text-surface-400 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>info@uludagdis.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-surface-400">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span>Osmangazi Mah. Sağlık Cad. No:12/A Osmangazi / Bursa</span>
              </li>
            </ul>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Hızlı Bağlantılar</h4>
            <ul className="space-y-3">
              {['İmplant Tedavisi', 'Estetik Diş Hekimliği', 'Ortodonti', 'Çocuk Diş Hekimliği', 'Kanal Tedavisi', 'Hekimlerimiz'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-surface-400 hover:text-brand-400 transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours Col */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Çalışma Saatleri</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-surface-400">
                <Clock className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="w-full">
                  <div className="flex justify-between border-b border-white/10 pb-2 mb-2">
                    <span>Pzt - Cum</span>
                    <span className="text-white">09:00 - 19:00</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2 mb-2">
                    <span>Cumartesi</span>
                    <span className="text-white">09:00 - 15:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pazar</span>
                    <span className="text-brand-400">Kapalı</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-surface-500 text-sm">
            &copy; {new Date().getFullYear()} Özel Uludağ Diş. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-surface-500 hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="text-surface-500 hover:text-white transition-colors">KVKK Aydınlatma Metni</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
