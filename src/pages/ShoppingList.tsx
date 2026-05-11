import { TopBar } from "../components/layout/TopBar";
import { motion } from "motion/react";
import { Search, Plus, Minus, Check, Filter } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/src/lib/utils";
import { auth, db, OperationType, handleFirestoreError } from "@/src/lib/firebase";
import { collection, onSnapshot, doc, updateDoc, query, where, setDoc } from "firebase/firestore";
import { useLanguage } from "../contexts/LanguageContext";

export function ShoppingList() {
  const { t, language } = useLanguage();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;
    const path = `users/${auth.currentUser.uid}/shoppingList`;
    const q = query(collection(db, path));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setItems(list);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, []);

  const toggleItem = async (itemId: string, currentChecked: boolean) => {
    if (!auth.currentUser) return;
    const path = `users/${auth.currentUser.uid}/shoppingList/${itemId}`;
    try {
      await updateDoc(doc(db, path), {
        checked: !currentChecked
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const addItem = async () => {
    if (!auth.currentUser) return;
    const promptText = t("add_item_prompt");
    const name = window.prompt(promptText);
    if (!name) return;
    
    const userId = auth.currentUser.uid;
    const path = `users/${userId}/shoppingList`;
    
    try {
      await setDoc(doc(collection(db, path)), {
        userId,
        name,
        category: "Mercearia",
        qty: 1,
        unit: "unid",
        checked: false
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const categories = language === "pt" 
    ? ["Hortifruti", "Proteínas", "Mercearia"]
    : ["Produce", "Proteins", "Grocery"];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 px-gutter max-w-3xl mx-auto"
    >
      <TopBar title={t("shopping_list_title")} />
      
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-primary tracking-tight">{language === "pt" ? "Suas Compras" : "Your Shopping"}</h1>
        <p className="text-on-surface-variant">{t("shopping_subtitle")}</p>
      </header>

      <div className="flex gap-2 mb-8">
        <div className="relative flex-1">
          <input 
            className="w-full bg-surface-container-low border-none rounded-xl px-12 py-4 focus:ring-2 focus:ring-primary transition-all" 
            placeholder={t("search_placeholder")} 
          />
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
        </div>
        <button className="bg-surface-container-low p-4 rounded-xl text-primary">
          <Filter size={20} />
        </button>
      </div>

      <div className="space-y-8 pb-12">
        {categories.map(cat => (
          <div key={cat}>
            <h3 className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 border-b border-surface-container pb-2">{cat}</h3>
            <div className="space-y-2">
              {items.filter(it => it.cat === cat || it.category === cat || (cat === "Mercearia" && !it.cat && !it.category) || (cat === "Grocery" && !it.cat && !it.category)).map(item => (
                <div 
                  key={item.id}
                  className={cn(
                    "flex items-center justify-between p-4 bg-white rounded-2xl card-shadow transition-all",
                    item.checked && "opacity-60"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleItem(item.id, item.checked)}
                      className={cn(
                        "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all",
                        item.checked ? "bg-primary border-primary text-white" : "border-outline-variant"
                      )}
                    >
                      {item.checked && <Check size={16} />}
                    </button>
                    <div>
                      <p className={cn("font-semibold", item.checked && "line-through lowercase first-letter:uppercase")}>{item.name}</p>
                      <p className="text-[10px] font-bold text-on-surface-variant uppercase">{item.qty} {item.unit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary active:scale-90 transition-transform">
                      <Minus size={16} />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary active:scale-90 transition-transform">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {items.filter(it => it.cat === cat || it.category === cat).length === 0 && (
                <p className="text-xs text-on-surface-variant/40 italic p-4">{t("no_items")}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <button 
        onClick={addItem}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-transform z-50"
      >
        <Plus size={24} />
      </button>
    </motion.div>
  );
}
