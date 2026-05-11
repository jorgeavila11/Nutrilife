import { motion } from "motion/react";
import { Check, Star, Zap, ShieldCheck, X } from "lucide-react";
import { Link } from "react-router-dom";

export function Premium({ onClose }: { onClose: () => void }) {
  const features = [
    { title: "Planejamento por IA", desc: "Receitas de precisão baseadas no seu perfil e gostos.", icon: Star },
    { title: "Scanner Inteligente", desc: "Analise qualquer alimento por foto ou código de barras.", icon: Zap },
    { title: "Chat com Especialistas", desc: "Acesso 24/7 a nutricionistas certificados.", icon: ShieldCheck },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] bg-surface flex flex-col p-container-padding overflow-y-auto"
    >
      <header className="flex justify-between items-center mb-8">
        <button onClick={onClose} className="p-2 hover:bg-surface-container rounded-full transition-colors">
          <X size={24} />
        </button>
        <span className="bg-secondary-container/20 text-secondary px-3 py-1 rounded-full text-[10px] font-bold border border-secondary/20 uppercase">Premium</span>
      </header>

      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Desbloqueie seu potencial máxmo</h1>
        <p className="text-on-surface-variant">Junte-se a milhares de membros que alcançaram seus objetivos com nossa tecnologia avançada.</p>
      </section>

      <div className="space-y-6 mb-12">
        {features.map((f, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl card-shadow flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-container/10 flex-shrink-0 flex items-center justify-center text-primary">
              <f.icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">{f.title}</h3>
              <p className="text-sm text-on-surface-variant">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto bg-surface-container-low p-8 rounded-[32px] text-center border-2 border-primary shadow-xl">
        <span className="text-primary font-bold text-xs uppercase tracking-widest">Plano Anual</span>
        <div className="flex items-baseline justify-center gap-1 my-2">
          <span className="text-4xl font-bold">R$ 99</span>
          <span className="text-on-surface-variant">/ano</span>
        </div>
        <p className="text-xs text-on-surface-variant mb-6">Equivale a apenas R$ 8,25 por mês</p>
        
        <button className="w-full gradient-orange text-on-secondary font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform mb-4">
          Começar Teste Grátis de 7 Dias
        </button>
        <p className="text-[10px] text-on-surface-variant">Sem cobrança hoje. Cancele quando quiser.</p>
      </div>

      <button onClick={onClose} className="mt-6 text-primary font-bold text-sm underline">Voltar para o gratuito</button>
    </motion.div>
  );
}
