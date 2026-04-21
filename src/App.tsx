/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Scissors, 
  ShoppingBag, 
  Heart,
  Instagram,
  Facebook,
  ExternalLink,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Star
} from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

// Nova Logo vinculada
const LOGO_URL = "https://i.postimg.cc/NFX92NnW/16aa6658-3bc1-4ea9-8f73-d8e0157254ad.jpg";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`glass-card rounded-[2rem] px-6 py-3 flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'bg-white/80' : 'bg-white/40'
        }`}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-2 border-white">
              <img src={LOGO_URL} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-black leading-none text-slate-900 tracking-tighter">MACEDOG</h1>
              <p className="text-[10px] uppercase font-bold text-brand-primary tracking-widest">Pet Boutique</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-10">
            {['Serviços', 'Localização', 'Agendar'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-brand-primary transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="https://wa.me/5511930009951" 
              target="_blank" 
              className="bg-brand-primary text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-brand-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contato</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20 px-6">
      <motion.div style={{ y, scale }} className="absolute inset-x-4 inset-y-10 z-0">
        <div className="absolute inset-0 bg-slate-900/40 z-10 rounded-[4rem]" />
        <img 
          src="https://images.unsplash.com/photo-1541591490109-6a037b12702c?auto=format&fit=crop&q=80&w=1920" 
          alt="Pets Felizes" 
          className="w-full h-full object-cover rounded-[4rem]"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      
      <div className="container mx-auto relative z-20 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8 sm:mb-12">
            <Sparkles className="w-4 h-4 text-brand-accent" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">Referência no Brooklin</span>
          </div>

          <h2 className="text-5xl md:text-8xl lg:text-9xl font-black text-white leading-[0.85] mb-8 tracking-tighter uppercase">
            Estilo que <br />
            <span className="text-gradient brightness-125 px-2">eles merecem.</span>
          </h2>

          <p className="text-lg md:text-xl text-slate-200 mb-12 max-w-2xl mx-auto font-medium balance leading-relaxed">
            Unimos o amor pelos animais com um atendimento de alto padrão. Banho, tosa e nutrição premium com a confiança Macedog.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 rounded-3xl font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-slate-100 transition-colors"
            >
              Nossos Serviços
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-5 bg-brand-primary text-white rounded-3xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-brand-primary/30 transition-all"
            >
              Agendar Agora
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <div className="w-px h-16 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

const BentoGrid = () => {
  const items = [
    {
      title: "Spa & Estética",
      desc: "Higiene facial, banho com ozônio e cortes artesanais.",
      icon: Scissors,
      color: "bg-rose-500",
      className: "md:col-span-2 md:row-span-2",
      image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Nutrição Elite",
      desc: "Alimentação curada para cada fase da vida.",
      icon: ShoppingBag,
      color: "bg-slate-800",
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Boutique",
      desc: "Acessórios exclusivos e artesanais.",
      icon: Sparkles,
      color: "bg-brand-primary",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Check-up Estético",
      desc: "Avaliação básica e cuidados preventivos de beleza.",
      icon: ShieldCheck,
      color: "bg-emerald-500",
      className: "md:col-span-2",
      image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="serviços" className="py-24 container mx-auto px-6">
      <div className="text-center mb-20">
        <span className="text-brand-primary font-black uppercase text-[10px] tracking-widest mb-4 block">Nossa Especialidade</span>
        <h2 className="text-4xl md:text-6xl lg:text-7xl">Cuidado em cada <br /> <span className="text-gradient">centímetro.</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {items.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`group relative overflow-hidden rounded-[3rem] min-h-[300px] ${item.className || ''} glass-card shadow-none hover:shadow-2xl transition-all duration-700`}
          >
            <div className="absolute inset-0 z-0">
              <img 
                src={item.image} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-20 group-hover:opacity-40" 
                alt={item.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-black/10" />
            </div>

            <div className="relative z-10 p-10 h-full flex flex-col justify-between">
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-white shadow-xl`}>
                <item.icon className="w-6 h-6" />
              </div>
              
              <div>
                <h3 className="text-2xl font-black mb-2 text-slate-800">{item.title}</h3>
                <p className="text-slate-500 text-sm font-semibold leading-relaxed max-w-xs">{item.desc}</p>
                
                <motion.button className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-primary opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  Ver detalhes <ChevronRight className="w-3 h-3" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="localização" className="py-24 bg-surface-muted rounded-[5rem] mx-4 mb-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative px-6">
            <div className="absolute -top-20 -left-10 w-64 h-64 bg-brand-primary/10 rounded-full blur-[100px] -z-10" />
            <h2 className="text-4xl md:text-6xl mb-8">O melhor do <br /> <span className="text-gradient">Brooklin.</span></h2>
            
            <div className="space-y-10">
              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 bg-white shadow-xl rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg mb-1">Endereço Premium</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">Rua Nova York, 482 <br /> Brooklin, São Paulo - SP</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 bg-white shadow-xl rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg mb-1">Horário Especial</h4>
                  <div className="text-slate-500 font-medium">
                    <p className="flex justify-between w-48 mb-1"><span>Seg - Sex:</span> <span>09h - 18h</span></p>
                    <p className="flex justify-between w-48"><span>Sábado:</span> <span>09h - 14h</span></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="https://maps.google.com/?q=Rua+Nova+York+482+Brooklin" target="_blank" className="flex-1 bg-slate-900 text-white px-8 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest text-center shadow-2xl hover:bg-black transition-colors">
                Abrir Mapa
              </a>
              <a href="tel:11930009951" className="bg-white border border-slate-200 text-slate-900 w-16 h-16 rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors">
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl group">
             <img 
               src="https://images.unsplash.com/photo-1513245533132-31f507417b26?auto=format&fit=crop&q=80&w=1000" 
               className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" 
               alt="Interior do Pet Shop" 
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-1000" />
             <div className="absolute bottom-10 left-10 right-10 glass-card p-8 rounded-3xl translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
               <div className="flex items-center gap-2 mb-2">
                 {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-brand-accent text-brand-accent" />)}
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">4.9 no Google</span>
               </div>
               <p className="text-slate-800 font-bold italic tracking-tight text-lg">"O melhor cuidado que meu dog já recebeu. O Brooklin precisava desse padrão."</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 container mx-auto px-6 border-t border-slate-100">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
        <div className="col-span-2 lg:col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-slate-100">
              <img src={LOGO_URL} alt="Logo Macedog" className="w-full h-full object-cover" />
            </div>
            <h4 className="text-xl font-black uppercase tracking-tighter">MACEDOG</h4>
          </div>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest leading-[2] mb-8 max-w-xs">
            Dedicados ao bem-estar animal desde 2023. Atendimento de boutique para pets de todos os estilos.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-brand-primary hover:border-brand-primary transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="hidden lg:block" />

        <div>
          <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-8">Menu</h5>
          <ul className="space-y-4 text-xs font-black uppercase tracking-widest text-slate-500">
            {['Serviços', 'Agendamento', 'Produtos', 'Localização'].map(item => (
              <li key={item}><a href="#" className="hover:text-brand-primary transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-8">Macedog Care</h5>
          <ul className="space-y-4 text-xs font-black uppercase tracking-widest text-slate-500">
            {['Suporte', 'Política', 'FAQ', 'Termos'].map(item => (
              <li key={item}><a href="#" className="hover:text-brand-primary transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">© 2023 MACEDOG PET SHOP • Todos os direitos reservados</p>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Aberto Agora</span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Feito com amor em São Paulo</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-brand-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <BentoGrid />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
