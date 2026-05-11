import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState, FormEvent } from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db, auth, OperationType, handleFirestoreError } from "@/src/lib/firebase";

export function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    sex: "",
    height: "",
    weight: ""
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    
    setLoading(true);
    const userId = auth.currentUser.uid;
    const path = `users/${userId}`;
    
    try {
      await setDoc(doc(db, path), {
        uid: userId,
        name: formData.name,
        age: Number(formData.age),
        sex: formData.sex,
        height: Number(formData.height),
        weight: Number(formData.weight),
        calorieGoal: 2000, // Default goal
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      onComplete();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col min-h-screen px-container-padding py-xl items-center justify-center bg-surface"
    >
      <div className="mb-8 w-full max-w-sm">
        <div className="w-full h-2 bg-surface-container rounded-full mb-6 overflow-hidden">
          <div className="h-full w-1/4 bg-primary transition-all duration-500" />
        </div>
        <h1 className="text-4xl font-bold mb-2">Vamos começar</h1>
        <p className="text-on-surface-variant">Conte-nos um pouco sobre você para que o NutriLife entenda melhor seu corpo.</p>
      </div>

      <form 
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-6"
      >
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Seu Nome</label>
          <input 
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none" 
            placeholder="Ex: João Silva" 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Idade</label>
            <input 
              required
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none" 
              placeholder="28" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Sexo</label>
            <select 
              required
              value={formData.sex}
              onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
              className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none appearance-none"
            >
              <option value="">Selecione</option>
              <option value="M">Masculino</option>
              <option value="F">Feminino</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Altura (cm)</label>
            <input 
              required
              type="number"
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: e.target.value })}
              className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none" 
              placeholder="180" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Peso (kg)</label>
            <input 
              required
              type="number"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
              className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none" 
              placeholder="75" 
            />
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
        >
          <span>{loading ? "Salvando..." : "Continuar"}</span>
          {!loading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
        </button>
      </form>
    </motion.div>
  );
}
