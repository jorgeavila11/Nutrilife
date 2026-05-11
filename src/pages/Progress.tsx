import { TopBar } from "../components/layout/TopBar";
import { motion } from "motion/react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useLanguage } from "../contexts/LanguageContext";

export function Progress() {
  const { t, language } = useLanguage();

  const weightData = [
    { date: "01/05", weight: 75.0 },
    { date: "10/05", weight: 74.2 },
    { date: "20/05", weight: 73.5 },
    { date: "30/05", weight: 72.8 },
    { date: language === "pt" ? "Ontem" : "Yesterday", weight: 72.2 },
    { date: language === "pt" ? "Hoje" : "Today", weight: 72.0 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 px-gutter max-w-4xl mx-auto"
    >
      <TopBar title={t("nav_progress")} />
      
      <header className="mb-8">
        <h2 className="text-3xl font-bold">{language === "pt" ? "Seu Progresso" : "Your Progress"}</h2>
        <p className="text-on-surface-variant">{language === "pt" ? "Veja como você está se saindo nos últimos 30 dias." : "See how you are doing in the last 30 days."}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl card-shadow">
          <p className="text-xs font-bold text-on-surface-variant uppercase mb-2">{language === "pt" ? "Peso Atual" : "Current Weight"}</p>
          <p className="text-4xl font-bold text-primary">72,0 <span className="text-sm font-normal text-on-surface-variant">kg</span></p>
          <p className="text-primary text-sm font-bold mt-2">{language === "pt" ? "-3,0 kg no total" : "-3.0 kg total"}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border-l-4 border-primary">
          <p className="text-xs font-bold text-on-surface-variant uppercase mb-2">{language === "pt" ? "Meta de Peso" : "Weight Goal"}</p>
          <p className="text-4xl font-bold text-on-surface">65,0 <span className="text-sm font-normal text-on-surface-variant">kg</span></p>
          <div className="mt-4 w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
             <div className="bg-primary h-full" style={{ width: '66%' }} />
          </div>
        </div>
      </div>

      <section className="bg-white p-6 rounded-2xl card-shadow mb-8">
        <h3 className="text-xl font-bold mb-6">{language === "pt" ? "Tendência de Peso" : "Weight Trend"}</h3>
        <div className="h-64 scale-95 origin-left">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edeeef" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#404943' }} />
              <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0px 10px 30px rgba(0,0,0,0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="weight" 
                stroke="#0f5238" 
                strokeWidth={4} 
                dot={{ fill: '#0f5238', r: 6 }} 
                activeDot={{ r: 8, fill: '#0f5238', stroke: '#fff', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold">{language === "pt" ? "Medidas Corporais" : "Body Measurements"}</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: language === "pt" ? "Cintura" : "Waist", value: "82 cm" },
            { label: language === "pt" ? "Quadril" : "Hips", value: "98 cm" },
            { label: language === "pt" ? "Peitoral" : "Chest", value: "104 cm" },
            { label: language === "pt" ? "Coxa" : "Thigh", value: "56 cm" },
          ].map((m, i) => (
            <div key={i} className="bg-surface-container-low p-4 rounded-xl flex justify-between items-center">
              <span className="font-semibold">{m.label}</span>
              <span className="text-primary font-bold">{m.value}</span>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
