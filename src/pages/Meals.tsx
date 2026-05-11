import { TopBar } from "../components/layout/TopBar";
import { motion } from "motion/react";
import { ShoppingCart, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";

export function Meals() {
  const { t, language } = useLanguage();

  const BrazilianRecipes = [
    { 
      name: language === "pt" ? "Tapioca de Queijo e Ovo" : "Tapioca with Cheese and Egg", 
      kcal: 280, 
      time: language === "pt" ? "10 min" : "10 min", 
      tag: language === "pt" ? "Café da Manhã" : "Breakfast" 
    },
    { 
      name: language === "pt" ? "Moqueca de Peixe Light" : "Light Fish Moqueca", 
      kcal: 420, 
      time: language === "pt" ? "30 min" : "30 min", 
      tag: language === "pt" ? "Almoço" : "Lunch" 
    },
    { 
      name: language === "pt" ? "Escondidinho de Batata Doce" : "Sweet Potato Escondidinho", 
      kcal: 380, 
      time: language === "pt" ? "25 min" : "25 min", 
      tag: language === "pt" ? "Jantar" : "Dinner" 
    },
    { 
      name: language === "pt" ? "Pão de Queijo Integral" : "Whole Wheat Cheese Bread", 
      kcal: 120, 
      time: language === "pt" ? "20 min" : "20 min", 
      tag: language === "pt" ? "Lanche" : "Snack" 
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 px-gutter max-w-4xl mx-auto"
    >
      <TopBar title={t("nav_meals")} />
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">{t("suggestions")}</h2>
        <Link 
          to="/shopping-list"
          className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-full text-sm font-bold btn-shadow hover:scale-105 transition-transform"
        >
          <ShoppingCart size={18} />
          {t("shopping_list_title")}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BrazilianRecipes.map((recipe, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl card-shadow flex flex-col gap-3 group cursor-pointer hover:bg-surface-container-low transition-colors">
            <div className="flex justify-between items-start">
              <span className="bg-primary-container/20 text-primary px-2 py-1 rounded-md text-[10px] font-bold uppercase">{recipe.tag}</span>
              <div className="text-right">
                 <p className="text-lg font-bold text-on-surface">{recipe.kcal} kcal</p>
                 <p className="text-xs text-on-surface-variant">{recipe.time}</p>
              </div>
            </div>
            <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{recipe.name}</h4>
            <div className="mt-auto pt-2 flex justify-end">
              <button className="p-2 bg-primary text-on-primary rounded-full">
                <Plus size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform z-50">
        <Plus size={32} />
      </button>
    </motion.div>
  );
}
