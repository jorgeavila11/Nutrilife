import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "pt" | "en";

const translations = {
  pt: {
    // Login
    login_title: "Bem-vindo de volta",
    signup_title: "Comece sua jornada",
    login_subtitle: "Insira suas credenciais para acessar sua conta.",
    signup_subtitle: "Junte-se à nossa comunidade de entusiastas do bem-estar.",
    name_label: "Nome Completo",
    email_label: "Endereço de E-mail",
    password_label: "Senha",
    confirm_password_label: "Confirmar Senha",
    forgot_password: "Esqueceu a senha?",
    sign_in_btn: "Entrar",
    sign_up_btn: "Cadastrar",
    processing: "Processando...",
    or_continue_with: "ou continue com",
    already_have_account: "Já tem uma conta?",
    dont_have_account: "Não tem uma conta?",
    log_in_link: "Entrar",
    sign_up_link: "Cadastrar-se",
    terms_privacy: "Ao se cadastrar, você concorda com nossos Termos de Serviço e Política de Privacidade.",
    
    // Dashboard
    dashboard_title: "NutriLife",
    hello: "Olá",
    calorie_goal: "Meta de Calorias",
    macros: "Macronutrientes",
    water_reminder: "Lembrete de Água",
    daily_suggestion: "Sugestão do Dia",
    
    // Bottom Nav
    nav_home: "Início",
    nav_meals: "Refeições",
    nav_progress: "Progresso",
    nav_profile: "Perfil",
    
    // Profile
    personal_info: "Informações Pessoais",
    premium_plan: "Plano NutriLife Premium",
    notifications: "Notificações",
    security: "Segurança",
    logout: "Sair da Conta",
    language: "Idioma",
    weight: "Peso",
    height: "Altura",
    age: "Idade",
    years: "anos",
    free_plan: "Plano Gratuito",
    
    // Shopping List
    shopping_list_title: "Lista de Compras",
    shopping_subtitle: "Itens necessários para sua semana saudável.",
    search_placeholder: "Buscar itens...",
    no_items: "Nenhum item nesta categoria.",
    add_item_prompt: "O que você precisa comprar?",
    
    // Meals
    meals_title: "Minhas Refeições",
    suggestions: "Sugestões",
    add_meal: "Adicionar Refeição",
  },
  en: {
    // Login
    login_title: "Welcome back",
    signup_title: "Start your journey",
    login_subtitle: "Enter your credentials to access your account.",
    signup_subtitle: "Join our community of wellness enthusiasts today.",
    name_label: "Full Name",
    email_label: "Email Address",
    password_label: "Password",
    confirm_password_label: "Confirm Password",
    forgot_password: "Forgot Password?",
    sign_in_btn: "Sign In",
    sign_up_btn: "Sign Up",
    processing: "Processing...",
    or_continue_with: "or continue with",
    already_have_account: "Already have an account?",
    dont_have_account: "Don't have an account?",
    log_in_link: "Log In",
    sign_up_link: "Sign Up",
    terms_privacy: "By signing up, you agree to our Terms of Service and Privacy Policy.",

    // Dashboard
    dashboard_title: "NutriLife",
    hello: "Hello",
    calorie_goal: "Calorie Goal",
    macros: "Macros",
    water_reminder: "Water Reminder",
    daily_suggestion: "Daily Suggestion",

    // Bottom Nav
    nav_home: "Home",
    nav_meals: "Meals",
    nav_progress: "Progress",
    nav_profile: "Profile",

    // Profile
    personal_info: "Personal Info",
    premium_plan: "NutriLife Premium Plan",
    notifications: "Notifications",
    security: "Security",
    logout: "Logout",
    language: "Language",
    weight: "Weight",
    height: "Height",
    age: "Age",
    years: "years",
    free_plan: "Free Plan",

    // Shopping List
    shopping_list_title: "Shopping List",
    shopping_subtitle: "Necessary items for your healthy week.",
    search_placeholder: "Search items...",
    no_items: "No items in this category.",
    add_item_prompt: "What do you need to buy?",

    // Meals
    meals_title: "My Meals",
    suggestions: "Suggestions",
    add_meal: "Add Meal",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations["pt"]) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem("app_lang") as Language) || "pt";
  });

  useEffect(() => {
    localStorage.setItem("app_lang", language);
  }, [language]);

  const t = (key: keyof typeof translations["pt"]) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
