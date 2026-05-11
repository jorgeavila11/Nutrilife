import { Search } from "lucide-react";
import { TopBar } from "../components/layout/TopBar";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db, auth } from "@/src/lib/firebase";
import { useLanguage } from "../contexts/LanguageContext";

export function Dashboard() {
  const { t, language } = useLanguage();
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      if (!auth.currentUser) return;
      const docRef = doc(db, "users", auth.currentUser.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserData(docSnap.data());
      }
    };
    fetchUser();
  }, []);

  const mealsList = [
    { title: language === "pt" ? "Café da Manhã" : "Breakfast", meal: language === "pt" ? "Tapioca com Queijo Coalho e Café" : "Tapioca with Cheese and Coffee", time: "08:00", kcal: 320, done: true },
    { title: language === "pt" ? "Lanche da Manhã" : "Morning Snack", meal: language === "pt" ? "Açaí com Granola (sem xarope)" : "Açaí with Granola", time: "10:30", kcal: 150, done: false },
    { title: language === "pt" ? "Almoço" : "Lunch", meal: language === "pt" ? "Peito de Frango com Quiabo" : "Chicken with Okra", time: "13:00", kcal: 480, done: false },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 px-gutter max-w-4xl mx-auto"
    >
      <TopBar title="NutriLife" userImage={auth.currentUser?.photoURL || undefined} />
      
      {/* Resumo de Calorias */}
      <section className="mb-8">
        <p className="text-secondary font-semibold text-xs uppercase tracking-widest mb-1">{language === "pt" ? "PLANO DE HOJE" : "TODAY'S PLAN"}</p>
        <h2 className="text-4xl font-bold text-on-surface">{language === "pt" ? "Menu Diário" : "Daily Menu"}</h2>
        
        <div className="mt-4 bg-surface-container-lowest p-6 rounded-2xl card-shadow flex items-center gap-6">
          <div className="flex-1">
            <div className="flex justify-between items-end mb-2">
              <p className="text-xs font-semibold text-on-surface-variant uppercase">{t("hello")}, {userData?.name || '...'}</p>
              <p className="text-right">
                <span className="text-3xl font-bold text-primary">1.450</span>
                <span className="text-xs font-semibold text-on-surface-variant ml-1">/ {userData?.calorieGoal || 2000} kcal</span>
              </p>
            </div>
            <div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-primary-container" 
                style={{ width: '65%' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Próxima Sugestão com comida brasileira */}
      <section className="mb-8">
        <h3 className="text-xl font-bold mb-4">{language === "pt" ? "Sugestão Brasileira" : "Brazilian Suggestion"}</h3>
        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-4 shadow-lg group cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80" 
            alt="Brazilian Food" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase mb-2 inline-block">{language === "pt" ? "Almoço" : "Lunch"}</span>
            <h4 className="text-2xl font-bold">{language === "pt" ? "Feijoada Light com Arroz Integral" : "Light Feijoada with Brown Rice"}</h4>
            <p className="text-sm opacity-90">{language === "pt" ? "Rica em fibras e proteínas" : "Rich in fiber and protein"} • 450 kcal</p>
          </div>
        </div>
      </section>

      {/* Lista de Refeições */}
      <div className="space-y-4">
        {mealsList.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl card-shadow flex items-center justify-between border-l-4 border-primary">
            <div>
              <h4 className="font-bold text-lg">{item.title}</h4>
              <p className="text-on-surface-variant text-sm">{item.meal}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-secondary font-bold">{item.time}</p>
              <p className="text-primary font-bold">{item.kcal} kcal</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
