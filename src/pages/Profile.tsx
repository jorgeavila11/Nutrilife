import { TopBar } from "../components/layout/TopBar";
import { motion } from "motion/react";
import { Settings, CreditCard, Shield, LogOut, ChevronRight, Languages } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { auth, db } from "@/src/lib/firebase";
import { signOut } from "firebase/auth";
import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { useLanguage } from "../contexts/LanguageContext";

export function Profile() {
  const { t, language, setLanguage } = useLanguage();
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

  const handleLogout = () => {
    signOut(auth);
  };

  const toggleLanguage = () => {
    setLanguage(language === "pt" ? "en" : "pt");
  };

  const menuItems = [
    { label: t("personal_info"), icon: Settings },
    { label: t("premium_plan"), icon: CreditCard, color: "text-secondary" },
    { label: t("security"), icon: Shield },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 px-gutter max-w-4xl mx-auto"
    >
      <TopBar title={t("nav_profile")} />
      
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-primary-container border-4 border-white shadow-lg overflow-hidden mb-4">
          <img 
            src={auth.currentUser?.photoURL || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80"} 
            alt="Usuário" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
        </div>
        <h2 className="text-2xl font-bold">{userData?.name || auth.currentUser?.displayName || "..."}</h2>
        <p className="text-on-surface-variant">{language === "pt" ? "Brasil" : "Brazil"} • {t("free_plan")}</p>
        <div className="mt-2 flex gap-4 text-xs font-bold text-primary">
          <span>{userData?.weight || 0} kg</span>
          <span>{userData?.height || 0} cm</span>
          <span>{userData?.age || 0} {t("years")}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-surface-container">
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button 
              key={idx} 
              className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors border-b last:border-b-0 border-surface-container"
            >
              <div className="flex items-center gap-3">
                <Icon size={20} className={item.color || "text-on-surface-variant"} />
                <span className={cn("font-semibold", item.color)}>{item.label}</span>
              </div>
              <ChevronRight size={20} className="text-outline-variant" />
            </button>
          );
        })}
        
        <button 
          onClick={toggleLanguage}
          className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors border-surface-container"
        >
          <div className="flex items-center gap-3">
            <Languages size={20} className="text-on-surface-variant" />
            <span className="font-semibold">{t("language")}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase text-primary">{language === "pt" ? "Português" : "English"}</span>
            <ChevronRight size={20} className="text-outline-variant" />
          </div>
        </button>
      </div>

      <div className="mt-8">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 p-5 text-red-600 font-bold hover:bg-red-50 rounded-2xl transition-colors"
        >
          <LogOut size={20} />
          {t("logout")}
        </button>
      </div>

      <div className="mt-12 text-center text-[10px] text-outline-variant uppercase tracking-[0.2em]">
        NutriLife v1.0.0
      </div>
    </motion.div>
  );
}
