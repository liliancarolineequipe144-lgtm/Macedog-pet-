/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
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
  ExternalLink
} from 'lucide-react';
import { useRef } from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm transition-transform hover:scale-105">
            M
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            Macedog <span className="text-brand-blue">Pet Shop</span>
          </h1>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500 uppercase tracking-wider">
          <a href="#services" className="hover:text-brand-blue transition-colors">Serviços</a>
          <a href="#contact" className="hover:text-brand-blue transition-colors">Contato</a>
          <a href="#location" className="hover:text-brand-blue transition-colors">Localização</a>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:block text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Agendamentos</p>
            <p className="text-sm font-bold text-slate-700">(11) 93000-9951</p>
          </div>
          <a 
            href="https://wa.me/5511930009951" 
            target="_blank" 
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-all hover:scale-105 active:scale-95"
          >
            WhatsApp
          </a>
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
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center overflow-hidden pt-20">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/macedog-hero/1920/1080?brightness=0.6" 
          alt="Happy dog" 
          className="w-full h-full object-cover grayscale-[0.2] brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue rounded-lg text-xs font-bold uppercase tracking-widest mb-6 border border-brand-blue/20">
            Profissionalismo & Carinho
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8 uppercase tracking-tighter">
            Cuidado Especial <br />
            <span className="text-brand-blue">no Brooklin.</span>
          </h1>
          <p className="text-xl text-slate-200 mb-10 max-w-xl font-medium leading-relaxed">
            O melhor banho, tosa e nutrição para o seu melhor amigo, com profissionais apaixonados e tecnologia de ponta.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#services" 
              className="px-8 py-4 bg-brand-blue text-white rounded-xl font-bold text-lg hover:bg-brand-blue/90 shadow-lg shadow-brand-blue/30 transition-all hover:-translate-y-1"
            >
              Conhecer Serviços
            </a>
            <a 
              href="#location" 
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
            >
              Localização
            </a>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
};

const ServiceCard = ({ icon: Icon, title, description, image, delay, iconBg }: any) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors" />
      </div>
      <div className="flex flex-col gap-4">
        <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center shadow-sm`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2 text-slate-800">{title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed font-medium">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: Scissors,
      title: "Banho & Tosa",
      description: "Higiene completa e corte artístico com produtos hipoalergênicos de alta performance.",
      image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800",
      iconBg: "bg-blue-100 text-blue-600",
      delay: 0.1
    },
    {
      icon: ShoppingBag,
      title: "Rações Premium",
      description: "Seleção rigorosa das melhores marcas mundiais para garantir saúde e longevidade.",
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=800",
      iconBg: "bg-orange-100 text-orange-600",
      delay: 0.2
    },
    {
      icon: Heart,
      title: "Acessórios Exclusivos",
      description: "Curadoria de caminhas, guias e brinquedos que unem design, durabilidade e bem-estar.",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800",
      iconBg: "bg-purple-100 text-purple-600",
      delay: 0.3
    }
  ];

  return (
    <section id="services" className="py-24 container mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-xl">
          <p className="text-brand-blue font-bold uppercase tracking-widest text-[10px] mb-4">Serviços de Excelência</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">O que oferecemos</h2>
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <ServiceCard key={i} {...service} />
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 container mx-auto px-6">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div className="bg-slate-900 rounded-[2rem] p-12 relative overflow-hidden flex flex-col justify-end min-h-[500px] shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=80&w=1200" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
              alt="Contact Background"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 max-w-lg">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">Agende <br /> agora mesmo</h2>
              <p className="text-slate-300 text-lg font-medium mb-8">
                Garantimos o melhor atendimento para o seu pet com horários flexíveis e profissionais dedicados.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://wa.me/5511930009951"
                  className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-all flex items-center gap-3 shadow-lg shadow-green-500/20"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>WhatsApp</span>
                </a>
                <a 
                  href="tel:11930009951"
                  className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-lg"
                >
                  (11) 93000-9951
                </a>
              </div>
            </div>
          </div>
        </div>

        <aside className="flex flex-col gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex-1">
            <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-blue" />
              📍 Localização
            </h4>
            
            <div id="location" className="aspect-square w-full bg-slate-100 rounded-2xl mb-6 overflow-hidden relative border border-slate-200">
              <img 
                src="https://picsum.photos/seed/macedog-map/800/800"
                className="w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
                alt="Map Background"
              />
              <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-xs font-bold uppercase tracking-widest p-6 text-center">
                Rua Nova York, 482 - Brooklin
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Endereço</p>
                <p className="text-sm font-bold text-slate-700">Rua Nova York, 482</p>
                <p className="text-xs text-slate-500">Brooklin, São Paulo - SP</p>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Funcionamento</p>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 font-medium">Seg - Sex</span>
                    <span className="text-slate-800 font-bold">09h às 18h</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 font-medium">Sábado</span>
                    <span className="text-slate-800 font-bold">09h às 14h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-blue p-8 rounded-3xl text-white shadow-xl shadow-blue-200/50">
            <h4 className="text-xl font-extrabold mb-2 uppercase tracking-tighter italic">Excelência Animal</h4>
            <p className="text-blue-100 text-xs font-medium mb-6 uppercase tracking-widest leading-relaxed">
              O seu pet no lugar certo, com quem entende de verdade.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <p className="text-[10px] uppercase font-black tracking-widest">Loja Aberta Agora</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">
          © 2023 Macedog Pet Shop • Excelência Animal
        </p>
        <div className="hidden md:block w-px h-3 bg-slate-200" />
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Loja Aberta Agora</p>
        </div>
      </div>
      
      <div className="flex gap-6">
        <a href="#" className="text-slate-400 hover:text-brand-blue transition-colors">
          <Instagram className="w-5 h-5" />
        </a>
        <a href="#" className="text-slate-400 hover:text-brand-blue transition-colors">
          <Facebook className="w-5 h-5" />
        </a>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-app-bg selection:bg-brand-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
