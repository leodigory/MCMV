import { useState, useEffect } from 'react';
import { FileText, Clock, DollarSign, CheckCircle, Home as HomeIcon, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Design Philosophy: Premium High-Trust & Urgency
 * - Colors: Deep Navy (#0A2540), Trust Blue (#1E3A8A), Alert Red (#DC2626), Gold (#FBBF24)
 * - Typography: Montserrat (Headings), Roboto (Body)
 * - Animation: Smooth fade-ins (Framer Motion) + Pulse for urgency
 */

interface CountdownTime {
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Home() {
  const [countdown, setCountdown] = useState<CountdownTime>({
    hours: 23,
    minutes: 45,
    seconds: 30,
  });

  const [approvedCount, setApprovedCount] = useState(12);

  // Social Proof Counter Effect - Slow natural growth
  useEffect(() => {
    const interval = setInterval(() => {
      setApprovedCount(prev => prev + 1);
    }, 25000); // Increments every 25 seconds
    return () => clearInterval(interval);
  }, []);

  const whatsappNumber = '5585991491055';
  const whatsappMessage = encodeURIComponent(
    'Olá! Vi o site e gostaria de fazer uma simulação do Minha Casa Minha Vida. Quero saber mais sobre o Minha Casa Minha Vida. Me passa a lista da documentação necessária para conseguir o máximo de subsídio para o meu perfil que te mando a documentação agora!'
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) { minutes--; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        else { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (value: number) => String(value).padStart(2, '0');

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-yellow-300 selection:text-blue-900" style={{ fontFamily: "'Roboto', sans-serif" }}>

      {/* Urgency Bar */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white py-4 px-4 z-50 shadow-2xl border-b-4 border-yellow-400"
      >
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center">
          <div className="flex items-center gap-2 animate-pulse">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-300" />
            <span className="font-black text-lg sm:text-2xl tracking-wide uppercase drop-shadow-md" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              ÚLTIMA CHANCE! A PROMOÇÃO ENCERRA EM:
            </span>
          </div>
          <span className="font-mono font-black text-3xl sm:text-4xl text-yellow-300 bg-red-800 px-4 py-1 rounded-lg border-2 border-yellow-400 shadow-inner tracking-widest">
            {formatTime(countdown.hours)}:{formatTime(countdown.minutes)}:{formatTime(countdown.seconds)}
          </span>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-slate-900 text-white relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated Background Elements - Simplified for performance and contrast */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 opacity-20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-red-600 opacity-10 rounded-full blur-[120px]"></div>

        {/* Fixed Social Proof - moved to Bottom Left to clear view */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="fixed bottom-6 left-4 md:left-6 z-40 bg-white shadow-2xl p-3 md:p-4 rounded-xl border-l-8 border-red-600 max-w-[280px] cursor-pointer hover:scale-105 transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="bg-red-100 p-3 rounded-full animate-pulse">
              <span className="text-2xl">🔥</span>
            </div>
            <div>
              <motion.p
                key={approvedCount} // Triggers animation on change
                initial={{ scale: 1.5, color: "#22c55e" }}
                animate={{ scale: 1, color: "#111827" }}
                className="font-black text-gray-900 text-xl md:text-2xl leading-tight"
              >
                {approvedCount} FAMÍLIAS
              </motion.p>
              <p className="text-red-700 font-bold text-xs md:text-sm uppercase tracking-wide">PRÉ-APROVADAS HOJE!</p>
            </div>
          </div>
        </motion.div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <span className="inline-block py-1 px-3 rounded-full bg-yellow-400 text-blue-900 font-bold text-sm mb-4 tracking-wider">
                  OPORTUNIDADE EXCLUSIVA CAIXA
                </span>
                <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight text-white drop-shadow-lg" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  Chega de Pagar Aluguel! <span className="text-red-500">Conquiste o Que é Seu!</span>
                </h1>
                <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-xl font-medium">
                  Últimas <span className="text-yellow-400 font-bold">5 UNIDADES</span> com subsídio do Governo. Troque a parcela do aluguel pela prestação da SUA casa própria.
                </p>
              </motion.div>

              {/* Benefits Grid - High Contrast */}
              <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Pré-aprovação em 15 min", desc: "Análise rápida e segura" },
                  { title: "Use seu FGTS", desc: "Saque direto na análise" },
                  { title: "Saia do Aluguel!", desc: "More e pague no que é Seu!" },
                  { title: "Sem burocracia", desc: "Pré Aprovação 100% digital" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05, translateY: -5 }}
                    className="flex items-start gap-4 bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-lg hover:bg-slate-700 transition-all cursor-default"
                  >
                    <div className="bg-green-500 p-2 rounded-lg shadow-inner">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg">{item.title}</h3>
                      <p className="text-sm text-gray-300 font-medium">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-blue-600 rounded-2xl transform rotate-3 scale-105 opacity-20 blur-lg"></div>
              <img
                src="/images/hero-family-home.png"
                alt="Família feliz em sua nova casa"
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover border-4 border-slate-700"
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute -bottom-6 -left-6 bg-white text-blue-900 p-6 rounded-2xl shadow-xl font-bold text-center max-w-xs border-b-4 border-blue-900"
              >
                <div className="flex justify-center gap-1 mb-2 text-yellow-500">
                  {[1, 2, 3, 4, 5].map(i => <span key={i}>⭐</span>)}
                </div>
                <p className="text-2xl font-black">4.9/5</p>
                <p className="text-sm font-semibold text-gray-600">Nota de atendimento</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust & Partners Logos Section */}
      <section className="py-8 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">
            Parceiros Oficiais e Garantia
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Gov / MCMV Mock Logos */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-tr-lg rounded-bl-lg"></div>
              <span className="font-black text-xl text-blue-800" style={{ fontFamily: "'Montserrat', sans-serif" }}>Minha Casa Minha Vida</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-blue-700 rounded-full"></div>
              </div>
              <span className="font-bold text-lg text-gray-700">GOVERNO FEDERAL</span>
            </div>

            {/* Builders Mock Logos */}
            <span className="font-black text-2xl text-orange-600 tracking-tighter">MRV</span>
            <span className="font-bold text-2xl text-blue-600 tracking-wide">Tenda</span>
            <span className="font-extrabold text-2xl text-green-700 italic">Victa</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-24 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-blue-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Comece Sua Jornada Agora
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Clique no botão abaixo e fale com nosso especialista via WhatsApp. Sua vaga de pré-análise gratuita é reservada por <span className="font-bold text-red-600 px-1 bg-red-50">apenas 1 hora</span>.
            </p>

            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-xl rounded-full shadow-xl hover:shadow-2xl transition-all group"
            >
              <MessageCircle className="w-6 h-6 group-hover:animate-bounce" />
              QUERO MINHA ANÁLISE GRATUITA
            </motion.a>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 bg-gray-50 py-2 px-4 rounded-full inline-block mx-auto">
              <CheckCircle className="w-4 h-4 text-green-500" />
              Atendimento Rápido. Análise de crédito sem custo e sem compromisso.
            </div>
          </div>
        </div>
      </motion.section>

      {/* Documents Section */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-blue-900 mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Passo a passo para buscar sua aprovação!
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simplificamos tudo para você. Veja como é fácil.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: FileText, title: "Identificação", desc: "Documento de identidade (RG) e Cadastro de Pessoa Física (CPF).", color: "blue" },
              { icon: DollarSign, title: "Comprove sua Renda", desc: "Contra cheque - dois últimos OU extrato bancário dos últimos 6 meses.", color: "green" },
              { icon: HomeIcon, title: "Seu endereço atual", desc: "Conta de água, luz, gás ou telefone com seu endereço atual.", color: "purple" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-xl p-8 border-b-4 border-transparent hover:border-blue-600 transition-all"
              >
                <div className={`w-20 h-20 bg-${item.color}-100 rounded-full flex items-center justify-center mb-6 mx-auto`}>
                  <item.icon className="w-10 h-10 text-blue-900" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 text-center mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>{item.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="bg-blue-900 text-white rounded-2xl p-10 text-center shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50"></div>
            <p className="text-xl mb-4 font-light">
              🔒 <span className="font-bold text-yellow-300">Segurança em Primeiro Lugar</span>
            </p>
            <p className="text-blue-100 max-w-3xl mx-auto text-lg">
              O primeiro passo é iniciar o processo com nosso especialista para identificar seu perfil. Vamos te orientar sobre tudo e como conseguir sua aprovação de forma segura.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image & Features Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-black text-blue-900 mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Seu Novo Lar Espera Por Você
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Apartamentos modernos, bem localizados e com preços acessíveis. O programa Minha Casa Minha Vida oferece subsídios que tornam o sonho da casa própria uma realidade.
              </p>
              <div className="space-y-6">
                {[
                  "Localização estratégica com infraestrutura completa",
                  "Áreas de lazer e segurança 24h",
                  "Financiamento com juros reduzidos"
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg"
                  >
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-800 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-yellow-400/20 rounded-full blur-2xl"></div>
              <img
                src="/images/modern-apartment-interior.png"
                alt="Interior moderno"
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-500"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-slate-100 to-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              <div className="absolute top-10 -left-10 w-20 h-20 bg-blue-500 rounded-full opacity-20 blur-xl"></div>
              <img
                src="/images/documents-organized.png"
                alt="Processo Organizado"
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover border-8 border-white"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-4xl font-black text-blue-900 mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Processo Simples e Transparente
              </h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Não há surpresas. Tudo de forma clara e honesta, para buscar junto a CAIXA a aprovação do seu perfil.
              </p>

              <div className="relative border-l-4 border-blue-200 pl-8 space-y-12 ml-4">
                {[
                  { title: "Simulação Gratuita", desc: "Converse com nosso especialista e descubra seu potencial de compra." },
                  { title: "Subsídio do Minha Casa Minha Vida", desc: "Validamos as melhores taxas e subsídios para o seu perfil." },
                  { title: "Conquista da Chave", desc: "Aprovou? Assinou com entrada quase zerada. Simples e transparente." }
                ].map((step, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[42px] top-0 flex items-center justify-center w-10 h-10 rounded-full bg-blue-900 text-white font-bold ring-4 ring-white shadow-lg">
                      {idx + 1}
                    </span>
                    <h3 className="font-bold text-xl text-blue-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Hero CTA */}
      <section className="py-32 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center bg-no-repeat relative bg-fixed text-white">
        <div className="absolute inset-0 bg-blue-900/90 backdrop-blur-sm"></div>
        <div className="container mx-auto px-4 relative z-10 text-center space-y-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Não Deixe Esta Oportunidade Passar
            </h2>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto font-light">
              Vagas limitadas e subsídio máximo para seu perfil disponível.
            </p>
            <p className="text-xl font-bold text-yellow-400 mt-2">
              Fale com nosso especialista agora!
            </p>
          </motion.div>

          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-green-500 text-white font-black text-xl rounded-full shadow-[0_0_40px_rgba(34,197,94,0.6)] hover:shadow-[0_0_60px_rgba(34,197,94,0.8)] transition-all animate-pulse"
          >
            <MessageCircle className="w-8 h-8" />
            VERIFICAR MEU SUBSÍDIO AGORA
          </motion.a>

          <p className="text-blue-200 text-sm">
            Horário de atendimento estendido: Segunda a Sábado, 8h às 20h
          </p>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-500 text-white pl-6 pr-4 py-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.5)] hover:bg-green-600 transition-colors cursor-pointer group"
      >
        <span className="font-bold text-lg hidden sm:block">SIMULE AGORA!</span>
        <div className="bg-white/20 p-2 rounded-full">
          <MessageCircle className="w-8 h-8 animate-bounce" />
        </div>
      </motion.a>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="container mx-auto px-4 text-center space-y-6">
          <div className="flex items-center justify-center gap-2 mb-8">
            <HomeIcon className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-white">Minha Casa Minha Vida</span>
          </div>
          <p className="max-w-md mx-auto">Programa de financiamento habitacional do Governo Federal. Facilitamos o seu acesso à moradia digna.</p>
          <div className="pt-8 border-t border-slate-900 text-sm">
            <p className="mb-2">✅ Seus dados estão 100% seguros. Conformidade com LGPD.</p>
            <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
