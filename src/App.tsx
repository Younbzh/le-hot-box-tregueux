// 📁 src/App.tsx - Version pour Hot Box Trégueux
import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, Mail, Clock, ChevronRight, Users, Sparkles } from 'lucide-react';
import { siteConfig } from './config/siteConfig';

export default function App() {
  const [ageVerified, setAgeVerified] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!ageVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-zinc-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-light text-red-400 mb-2 tracking-wide">
              {siteConfig.clubName}
            </h1>
            <p className="text-zinc-400 text-sm">{siteConfig.city}</p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <p className="text-zinc-300 text-sm leading-relaxed">
                Ce site est exclusivement réservé à un public majeur et averti.
              </p>
            </div>
            
            <div className="text-zinc-400 text-xs leading-relaxed space-y-3">
              <p>En accédant à ce site, je certifie :</p>
              <ul className="space-y-2 pl-4">
                <li>• Avoir atteint l'âge de majorité légale dans mon pays</li>
                <li>• Être averti du caractère érotique du contenu</li>
                <li>• Avoir mis en place les moyens nécessaires pour empêcher l'accès aux mineurs</li>
                <li>• Consulter ce site à titre personnel</li>
              </ul>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setAgeVerified(true)}
                className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-3 rounded-lg transition-all duration-300 font-light tracking-wide"
              >
                J'accepte
              </button>
              <button
                onClick={() => window.location.href = 'https://www.google.com'}
                className="flex-1 bg-white/5 hover:bg-white/10 text-zinc-400 py-3 rounded-lg transition-all duration-300 font-light tracking-wide border border-white/10"
              >
                Quitter
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Le Temple', href: '#temple' },
    { label: 'Espaces', href: '#espaces' },
    { label: 'Soirées', href: '#soirees' },
    { label: 'Tarifs', href: '#tarifs' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-zinc-900/95 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-light tracking-wider text-red-400">
                {siteConfig.clubName}
              </h1>
              <p className="text-xs text-zinc-500 font-light">{siteConfig.positioning}</p>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-light text-zinc-400 hover:text-red-400 transition-colors duration-300"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-zinc-400 hover:text-red-400"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-zinc-900 border-t border-white/5">
            <div className="px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-sm font-light text-zinc-400 hover:text-red-400 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-red-950/20 to-zinc-800"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(239,68,68,0.08),transparent_40%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(220,38,38,0.06),transparent_40%)]"></div>
        
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="text-6xl">🔥</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-extralight text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-red-400 mb-6 tracking-wide">
            {siteConfig.hero.title}
          </h2>
          <p className="text-xl md:text-2xl text-zinc-300 font-light mb-8 leading-relaxed">
            {siteConfig.hero.subtitle}
          </p>
          <p className="text-lg text-zinc-400 font-light mb-4 max-w-2xl mx-auto italic">
            {siteConfig.hero.tagline}
          </p>
          <p className="text-base text-zinc-500 font-light mb-12 max-w-2xl mx-auto">
            {siteConfig.tone.promise}
          </p>
          <a
            href="#temple"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#temple')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 via-orange-600 to-red-700 hover:from-red-700 hover:via-orange-700 hover:to-red-800 text-white px-8 py-4 rounded-lg transition-all duration-300 font-light tracking-wide shadow-lg shadow-red-900/30"
          >
            {siteConfig.hero.cta}
            <ChevronRight size={20} />
          </a>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {siteConfig.values.map((value, idx) => (
              <div 
                key={idx}
                className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 text-center hover:border-red-500/30 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{value.icon}</div>
                <p className="text-zinc-400 text-xs font-light">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Temple Philosophy Section - Unique au Hot Box */}
      {siteConfig.templePhilosophy && (
        <section id="temple" className="py-24 bg-zinc-950 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent"></div>
          <div className="max-w-6xl mx-auto px-6 relative">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500/10 rounded-full mb-6">
                <Sparkles className="text-red-400" size={32} />
              </div>
              <h3 className="text-4xl font-light bg-gradient-to-r from-red-300 to-orange-300 bg-clip-text text-transparent mb-4">
                {siteConfig.templePhilosophy.title}
              </h3>
              <p className="text-zinc-400 max-w-3xl mx-auto leading-relaxed text-lg">
                {siteConfig.templePhilosophy.description}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {siteConfig.templePhilosophy.values.map((value, idx) => (
                <div 
                  key={idx}
                  className="bg-gradient-to-br from-zinc-800/80 to-red-950/20 rounded-2xl p-6 border border-red-500/10 shadow-xl hover:shadow-2xl hover:shadow-red-900/20 transition-all duration-500 text-center"
                >
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h4 className="text-xl font-light text-red-300 mb-3">{value.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      <section className="py-24 bg-zinc-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto px-6 relative">
          <h3 className="text-4xl font-light bg-gradient-to-r from-orange-300 to-red-300 bg-clip-text text-transparent mb-12 text-center">
            Hot Box - Le plus vibrant de Bretagne
          </h3>
          
          <div className="bg-gradient-to-br from-zinc-800/80 to-red-950/20 rounded-2xl p-8 border border-red-500/10 shadow-xl">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <p className="text-red-300 font-light mb-2">Public</p>
                <p className="text-2xl text-orange-300">{siteConfig.audience.primary}</p>
              </div>
              <div className="text-center">
                <p className="text-red-300 font-light mb-2">Orientations</p>
                <p className="text-xl text-orange-300">{siteConfig.audience.secondary}</p>
              </div>
              <div className="text-center">
                <p className="text-red-300 font-light mb-2">Ambiance</p>
                <p className="text-xl text-orange-300">{siteConfig.tone.keywords.slice(0, 3).join(' • ')}</p>
              </div>
            </div>
            <p className="text-zinc-400 text-sm mt-6 text-center italic">
              {siteConfig.audience.philosophy}
            </p>
          </div>
        </div>
      </section>

      {/* Spaces Section */}
      <section id="espaces" className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <h3 className="text-4xl font-light bg-gradient-to-r from-red-300 to-orange-300 bg-clip-text text-transparent mb-4 text-center">
            Nos Espaces
          </h3>
          <p className="text-zinc-400 text-center mb-16 font-light italic">
            500 m² avec piscine géante, salle de mousse et bien plus
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {siteConfig.spaces.map((space, idx) => (
              <div 
                key={idx}
                className="bg-zinc-900/50 border border-white/5 rounded-xl p-6 hover:border-red-500/30 hover:bg-gradient-to-br hover:from-zinc-900/80 hover:to-red-950/20 transition-all duration-500 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {space.emoji}
                </div>
                <h4 className="text-xl font-light text-red-300 mb-3 group-hover:text-orange-300 transition-colors">
                  {space.title}
                </h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                  {space.description}
                </p>
                <p className="text-zinc-500 text-xs italic">
                  {space.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="soirees" className="py-24 bg-zinc-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <h3 className="text-4xl font-light bg-gradient-to-r from-orange-300 to-red-300 bg-clip-text text-transparent mb-4 text-center">
            Nos Soirées
          </h3>
          <p className="text-zinc-400 text-center mb-16 font-light italic">
            Événements réguliers et ambiance vibrante
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {siteConfig.events.map((event, idx) => (
              <div 
                key={idx}
                className="bg-gradient-to-br from-zinc-800 to-red-950/30 border border-red-500/20 rounded-xl p-8 hover:shadow-2xl hover:shadow-red-900/20 transition-all duration-500"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 p-3 rounded-lg">
                    <Users className="text-red-400" size={28} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-light text-red-300 mb-2">{event.title}</h4>
                    <p className="text-orange-300 text-sm font-light">{event.schedule}</p>
                  </div>
                </div>
                <p className="text-zinc-300 mb-4 leading-relaxed">{event.description}</p>
                <p className="text-zinc-500 text-sm italic">{event.atmosphere}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="tarifs" className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <h3 className="text-4xl font-light bg-gradient-to-r from-red-300 to-orange-300 bg-clip-text text-transparent mb-4 text-center">
            Nos Tarifs
          </h3>
          <p className="text-zinc-500 text-center mb-12 font-light">{siteConfig.pricing.includes}</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Mardi */}
            {siteConfig.pricing.mardi && (
              <div className="bg-gradient-to-br from-red-900/20 to-zinc-800/50 border border-red-500/20 rounded-2xl p-8">
                <h4 className="text-2xl font-light text-red-300 mb-6 text-center">Mardi Prolongé</h4>
                <p className="text-zinc-400 text-xs text-center mb-6">Jusqu'à 01h</p>
                <div className="space-y-4">
                  {siteConfig.pricing.mardi.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-baseline border-b border-white/5 pb-3">
                      <div>
                        <span className="text-zinc-400 font-light">{item.label}</span>
                        <p className="text-zinc-500 text-xs">{item.note}</p>
                      </div>
                      <span className="text-2xl font-light text-red-300">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Vendredi */}
            {siteConfig.pricing.vendredi && (
              <div className="bg-gradient-to-br from-orange-900/20 to-zinc-800/50 border border-orange-500/20 rounded-2xl p-8">
                <h4 className="text-2xl font-light text-orange-300 mb-6 text-center">Vendredi</h4>
                <p className="text-zinc-400 text-xs text-center mb-6">Jusqu'à 02h</p>
                <div className="space-y-4">
                  {siteConfig.pricing.vendredi.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-baseline border-b border-white/5 pb-3">
                      <div>
                        <span className="text-zinc-400 font-light">{item.label}</span>
                        <p className="text-zinc-500 text-xs">{item.note}</p>
                      </div>
                      <span className="text-2xl font-light text-orange-300">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Samedi */}
            {siteConfig.pricing.samedi && (
              <div className="bg-gradient-to-br from-red-900/20 to-zinc-800/50 border border-red-500/20 rounded-2xl p-8">
                <h4 className="text-2xl font-light text-red-300 mb-6 text-center">Samedi</h4>
                <p className="text-zinc-400 text-xs text-center mb-6">Jusqu'à 02h</p>
                <div className="space-y-4">
                  {siteConfig.pricing.samedi.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-baseline border-b border-white/5 pb-3">
                      <div>
                        <span className="text-zinc-400 font-light">{item.label}</span>
                        <p className="text-zinc-500 text-xs">{item.note}</p>
                      </div>
                      <span className="text-2xl font-light text-red-300">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-4xl font-light bg-gradient-to-r from-red-300 to-orange-300 bg-clip-text text-transparent mb-16 text-center">
            Nous Contacter
          </h3>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-red-500/10 p-3 rounded-lg">
                  <MapPin className="text-red-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-light text-red-300 mb-2">Adresse</h4>
                  <p className="text-zinc-400 font-light leading-relaxed">
                    {siteConfig.contact.address.street}<br />
                    {siteConfig.contact.address.city}<br />
                    {siteConfig.contact.address.region}
                  </p>
                  <p className="text-zinc-500 text-sm mt-2">{siteConfig.contact.address.access}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-red-500/10 p-3 rounded-lg">
                  <Phone className="text-red-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-light text-red-300 mb-2">Téléphone</h4>
                  <p className="text-zinc-400 font-light">{siteConfig.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-red-500/10 p-3 rounded-lg">
                  <Clock className="text-red-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-light text-red-300 mb-2">Horaires</h4>
                  <div className="text-zinc-400 font-light space-y-1 text-sm">
                    {siteConfig.contact.hours.map((h, idx) => (
                      <p key={idx}>{h.day} : {h.time}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-800/50 border border-white/5 rounded-2xl p-8">
              <h4 className="text-2xl font-light text-red-300 mb-6">Venez comme vous êtes !</h4>
              <div className="space-y-4 text-zinc-400 font-light leading-relaxed text-sm">
                <p>Le Hot Box vous accueille dans une ambiance décontractée où toutes les orientations sont célébrées.</p>
                <p>500 m² d'espaces avec piscine géante, salle de mousse et équipements complets pour des moments inoubliables.</p>
                <p className="pt-4 border-t border-white/5">
                  {siteConfig.contact.parking}
                </p>
                <p className="pt-4 border-t border-white/5 text-xs italic text-zinc-500">
                  {siteConfig.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-white/5 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-light text-red-400 mb-2">{siteConfig.clubName}</h2>
          <p className="text-zinc-500 text-sm font-light mb-6">{siteConfig.positioning}</p>
          <p className="text-zinc-600 text-xs font-light">
            © 2026 {siteConfig.clubName} - Site réservé aux adultes
          </p>
        </div>
      </footer>
    </div>
  );
}