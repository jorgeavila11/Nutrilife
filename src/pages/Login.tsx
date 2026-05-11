import { motion, AnimatePresence } from "motion/react";
import { Leaf, Eye, EyeOff, ArrowRight } from "lucide-react";
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { useState, FormEvent } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export function Login({ onLogin }: { onLogin: () => void }) {
  const { t } = useLanguage();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      onLogin();
    } catch (error) {
      console.error("Erro ao fazer login com Google:", error);
    }
  };

  const handleEmailAuth = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (isSignUp && password !== confirmPassword) {
      setError(t("confirm_password_label") === "Confirm Password" ? "Passwords do not match." : "As senhas não coincidem.");
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLogin();
    } catch (err: any) {
      console.error("Erro na autenticação:", err);
      if (err.code === "auth/invalid-credential") {
        setError(t("sign_in_btn") === "Sign In" ? "Invalid email or password." : "E-mail ou senha incorretos.");
      } else if (err.code === "auth/email-already-in-use") {
        setError(t("sign_in_btn") === "Sign In" ? "Email already in use." : "Este e-mail já está em uso.");
      } else if (err.code === "auth/weak-password") {
        setError(t("sign_in_btn") === "Sign In" ? "Password should be at least 6 characters." : "A senha deve ter pelo menos 6 caracteres.");
      } else {
        setError(t("sign_in_btn") === "Sign In" ? "An error occurred. Try again." : "Ocorreu um erro. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-container-padding relative bg-[#f1f5f3] overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl z-0" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-fixed/10 rounded-full blur-3xl z-0" />

      <main className="relative z-10 w-full max-w-[440px] flex flex-col items-center">
        {/* Header / Logo */}
        <header className="mb-8 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 bg-[#2d6a4f] rounded-2xl flex items-center justify-center mb-4 text-white mx-auto shadow-sm"
          >
            <Leaf size={32} fill="currentColor" />
          </motion.div>
          <h1 className="text-3xl font-extrabold text-[#0f5238] font-display tracking-tight">NutriLife</h1>
        </header>

        {/* Auth Card */}
        <motion.div 
          layout
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full bg-white/90 backdrop-blur-xl p-8 rounded-[48px] shadow-[0px_40px_80px_rgba(0,0,0,0.06)] border border-white"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-on-surface">
              {isSignUp ? t("signup_title") : t("login_title")}
            </h2>
            <p className="text-on-surface-variant text-sm mt-1">
              {isSignUp 
                ? t("signup_subtitle") 
                : t("login_subtitle")}
            </p>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-5">
            <AnimatePresence mode="wait">
              {isSignUp && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-1.5"
                >
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">{t("name_label")}</label>
                  <input 
                    required={isSignUp}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#f9fafb] border-none focus:ring-2 focus:ring-primary focus:bg-white rounded-2xl px-5 py-4 transition-all duration-200 outline-none text-on-surface placeholder-gray-300"
                    placeholder="Alex Johnson"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">{t("email_label")}</label>
              <input 
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#f9fafb] border-none focus:ring-2 focus:ring-primary focus:bg-white rounded-2xl px-5 py-4 transition-all duration-200 outline-none text-on-surface placeholder-gray-300"
                placeholder="alex@example.com"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{t("password_label")}</label>
                {!isSignUp && (
                  <button type="button" className="text-[10px] font-bold text-primary hover:opacity-70 transition-opacity">
                    {t("forgot_password")}
                  </button>
                )}
              </div>
              <div className="relative">
                <input 
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#f9fafb] border-none focus:ring-2 focus:ring-primary focus:bg-white rounded-2xl px-5 py-4 transition-all duration-200 outline-none text-on-surface placeholder-gray-400"
                  placeholder="••••••••"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {isSignUp && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-1.5 overflow-hidden"
                >
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">{t("confirm_password_label")}</label>
                  <input 
                    required={isSignUp}
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-[#f9fafb] border-none focus:ring-2 focus:ring-primary focus:bg-white rounded-2xl px-5 py-4 transition-all duration-200 outline-none text-on-surface placeholder-gray-400"
                    placeholder="••••••••"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <p className="text-red-500 text-xs text-center font-semibold">{error}</p>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[#245b44] text-white font-bold text-lg py-5 rounded-2xl shadow-lg active:scale-[0.98] transition-transform duration-200 disabled:opacity-70 flex items-center justify-center gap-2"
            >
              <span>{loading ? t("processing") : (isSignUp ? t("sign_up_btn") : t("sign_in_btn"))}</span>
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#e5e7eb]" />
            </div>
            <div className="relative flex justify-center text-[10px] font-bold">
              <span className="bg-white px-4 text-on-surface-variant uppercase tracking-widest">{t("or_continue_with")}</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-2 bg-white border border-[#e5e7eb] hover:bg-surface-container transition-colors py-4 rounded-2xl active:scale-95 transition-transform"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              <span className="font-bold text-sm text-on-surface">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 bg-white border border-[#e5e7eb] hover:bg-surface-container transition-colors py-4 rounded-2xl active:scale-95 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.03-.48-3.12 0-1.4.63-2.14.47-3-.4C4.15 16.5 4.3 11.23 7.37 11.08c1.1-.05 1.93.63 2.6.63.67 0 1.77-.73 3.12-.6 1.12.05 2.05.47 2.7 1.43-2.3 1.33-1.93 4.25.43 5.2-.45 1.1-.98 2.15-2.17 2.54M12.03 11c-.02 0-.03 0-.05 0 0-.02 0-.03 0-.05 0-1.87 1.48-3.4 3.35-3.4.02 0 .03 0 .05 0 0 .02 0 .03 0 .05 0 1.87-1.48 3.4-3.35 3.4" fill="currentColor"></path>
              </svg>
              <span className="font-bold text-sm text-on-surface">Apple</span>
            </button>
          </div>
        </motion.div>

        {/* Footer CTA */}
        <footer className="mt-8 text-center flex flex-col gap-8 pb-8">
          <p className="text-on-surface-variant font-medium">
            {isSignUp ? t("already_have_account") : t("dont_have_account")}
            <button 
              onClick={() => { setIsSignUp(!isSignUp); setError(""); }}
              className="text-[#2d6a4f] font-bold hover:underline ml-1.5"
            >
              {isSignUp ? t("log_in_link") : t("sign_up_link")}
            </button>
          </p>

          <p className="text-[11px] text-gray-400 leading-relaxed max-w-[280px] mx-auto">
            {t("terms_privacy")}
          </p>
        </footer>
      </main>
    </div>
  );
}
