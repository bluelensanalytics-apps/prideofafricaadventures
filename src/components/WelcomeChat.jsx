import React, { useState, useEffect } from 'react';
import { X, Phone, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/LanguageContext';
import WhatsAppIcon from '@/components/layout/WhatsAppIcon';

const CHAT_CONTENT = {
  en: {
    team: 'Pride of Africa Team',
    online: 'Online now',
    greeting: 'Welcome! 👋 How can we help you plan your',
    highlight: 'dream safari experience',
    body: 'Whether it\'s Kenya, Tanzania, Uganda, or a beach escape — our experts are ready to craft your perfect adventure.',
    whatsapp: 'Chat on WhatsApp',
    quote: 'Request a Free Safari Quote',
    call: 'Call Us: +254 704 559 568',
    dismiss: 'No thanks, I\'ll browse on my own',
  },
  fr: {
    team: 'Équipe Pride of Africa',
    online: 'En ligne maintenant',
    greeting: 'Bienvenue ! 👋 Comment pouvons-nous vous aider à planifier votre',
    highlight: 'safari de rêve',
    body: 'Kenya, Tanzanie, Ouganda ou escapade plage — nos experts sont prêts à créer votre aventure parfaite.',
    whatsapp: 'Chat sur WhatsApp',
    quote: 'Demander un Devis Gratuit',
    call: 'Nous Appeler : +254 704 559 568',
    dismiss: 'Non merci, je vais continuer à naviguer',
  },
  es: {
    team: 'Equipo Pride of Africa',
    online: 'En línea ahora',
    greeting: '¡Bienvenido! 👋 ¿Cómo podemos ayudarte a planificar tu',
    highlight: 'safari de ensueño',
    body: 'Ya sea Kenia, Tanzania, Uganda o una escapada a la playa — nuestros expertos están listos para crear tu aventura perfecta.',
    whatsapp: 'Chatear en WhatsApp',
    quote: 'Solicitar Propuesta Gratuita',
    call: 'Llámanos: +254 704 559 568',
    dismiss: 'No gracias, seguiré navegando',
  },
  zh: {
    team: 'Pride of Africa 团队',
    online: '现在在线',
    greeting: '欢迎！👋 我们如何帮您规划您的',
    highlight: '梦想Safari之旅',
    body: '无论是肯尼亚、坦桑尼亚、乌干达还是海滩度假 — 我们的专家随时为您打造完美的非洲探险。',
    whatsapp: 'WhatsApp咨询',
    quote: '申请免费Safari方案',
    call: '致电我们：+254 704 559 568',
    dismiss: '不用了，我先自己浏览',
  },
  de: {
    team: 'Pride of Africa Team',
    online: 'Jetzt online',
    greeting: 'Willkommen! 👋 Wie können wir Ihnen helfen, Ihre',
    highlight: 'Safari-Traumreise',
    body: 'Ob Kenia, Tansania, Uganda oder ein Strandurlaub — unsere Experten gestalten Ihr perfektes Abenteuer.',
    whatsapp: 'WhatsApp-Chat',
    quote: 'Kostenloses Angebot Anfordern',
    call: 'Rufen Sie Uns An: +254 704 559 568',
    dismiss: 'Nein danke, ich schaue mich selbst um',
  },
  ru: {
    team: 'Команда Pride of Africa',
    online: 'Сейчас онлайн',
    greeting: 'Добро пожаловать! 👋 Как мы можем помочь вам спланировать ваше',
    highlight: 'сафари мечты',
    body: 'Кения, Танзания, Уганда или отдых на пляже — наши эксперты готовы создать ваше идеальное приключение.',
    whatsapp: 'Чат в WhatsApp',
    quote: 'Запросить Бесплатное Предложение',
    call: 'Позвоните Нам: +254 704 559 568',
    dismiss: 'Нет спасибо, я сам посмотрю',
  },
};

export default function WelcomeChat() {
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();
  const c = CHAT_CONTENT[lang] || CHAT_CONTENT.en;

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('welcome_chat_shown');
    if (alreadyShown) return;
    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem('welcome_chat_shown', '1');
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => setVisible(false);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-24 right-5 z-50 w-80 max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl shadow-2xl border border-border/50 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-jungle px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center overflow-hidden flex-shrink-0">
                <img src="https://media.base44.com/images/public/6a327b79904368433b987e8e/baa80d9da_logo_light-01.png" alt="Pride of Africa Adventures & Safaris" className="w-full h-full object-contain p-0.5" />
              </div>
              <div>
                <p className="text-white text-sm font-medium">{c.team}</p>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#009900] inline-block"></span>
                  <span className="text-white/60 text-xs">{c.online}</span>
                </div>
              </div>
            </div>
            <button onClick={dismiss} className="text-white/60 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4">
            <div className="bg-muted/50 rounded-xl rounded-tl-none px-4 py-3 text-sm text-foreground leading-relaxed">
              {c.greeting} <strong>{c.highlight}</strong>?
              <br /><br />
              {c.body}
            </div>

            <div className="mt-4 space-y-2">
              <a href="https://wa.me/254704559568?text=Hello!%20I%27d%20like%20to%20plan%20a%20safari."
                target="_blank" rel="noopener noreferrer"
                className="w-full flex items-center gap-2.5 bg-[#009900] hover:bg-[#009900]/90 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
                <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
                {c.whatsapp}
              </a>
              <Link to="/contact" onClick={dismiss}
                className="w-full flex items-center gap-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
                {c.quote}
              </Link>
              <a href="tel:+254704559568"
                className="w-full flex items-center gap-2.5 border border-border text-muted-foreground hover:text-foreground hover:border-foreground text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" />
                {c.call}
              </a>
            </div>

            <button onClick={dismiss} className="mt-3 w-full text-xs text-muted-foreground hover:text-foreground transition-colors text-center">
              {c.dismiss}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}