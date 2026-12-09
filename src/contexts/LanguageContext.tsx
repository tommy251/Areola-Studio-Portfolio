import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "pt" | "es";

interface Translations {
  [key: string]: { en: string; pt: string; es: string };
}

const translations: Translations = {
  graphicDesigner: { en: "Graphic Designer", pt: "Designer Gráfico", es: "Diseñador Gráfico" },
  brandStrategist: { en: "Brand Strategist", pt: "Estrategista de Marca", es: "Estratega de Marca" },
  videoEditor: { en: "Video Editor", pt: "Editor de Vídeo", es: "Editor de Video" },
  selectedWorks: { en: "Selected Works", pt: "Trabalhos Selecionados", es: "Trabajos Seleccionados" },
  scrollToExplore: { en: "Scroll to explore", pt: "Role para explorar", es: "Desplaza para explorar" },
  contact: { en: "Contact", pt: "Contato", es: "Contacto" },
  services: { en: "Services", pt: "Serviços", es: "Servicios" },
  connect: { en: "Connect", pt: "Conectar", es: "Conectar" },
  brandIdentity: { en: "Brand Identity", pt: "Identidade de Marca", es: "Identidad de Marca" },
  graphicDesignService: { en: "Graphic Design", pt: "Design Gráfico", es: "Diseño Gráfico" },
  videoEditing: { en: "Video Editing", pt: "Edição de Vídeo", es: "Edición de Video" },
  allRightsReserved: { en: "All rights reserved", pt: "Todos os direitos reservados", es: "Todos los derechos reservados" },
  basedIn: { en: "Based in Lagos, Nigeria", pt: "Baseado em Lagos, Nigéria", es: "Basado en Lagos, Nigeria" },
  branding: { en: "Branding", pt: "Branding", es: "Branding" },
  close: { en: "Close", pt: "Fechar", es: "Cerrar" },
  back: { en: "Back", pt: "Voltar", es: "Volver" },
  // Category page descriptions
  brandIdentityDesc: { 
    en: "Crafting distinctive visual identities that tell your brand's unique story through strategic design.", 
    pt: "Criando identidades visuais distintas que contam a história única da sua marca através do design estratégico.", 
    es: "Creando identidades visuales distintivas que cuentan la historia única de tu marca a través del diseño estratégico." 
  },
  graphicDesignDesc: { 
    en: "Transforming ideas into compelling visual communications across print and digital media.", 
    pt: "Transformando ideias em comunicações visuais atraentes em mídia impressa e digital.", 
    es: "Transformando ideas en comunicaciones visuales atractivas en medios impresos y digitales." 
  },
  videoEditingDesc: { 
    en: "Bringing stories to life through cinematic editing, motion graphics, and post-production excellence.", 
    pt: "Dando vida a histórias através de edição cinematográfica, motion graphics e excelência em pós-produção.", 
    es: "Dando vida a historias a través de edición cinematográfica, motion graphics y excelencia en postproducción." 
  },
  // UI text
  projects: { en: "Projects", pt: "Projetos", es: "Proyectos" },
  noProjectsInCategory: { en: "No projects in this category yet", pt: "Nenhum projeto nesta categoria ainda", es: "Aún no hay proyectos en esta categoría" },
  backToHome: { en: "Back to Home", pt: "Voltar ao Início", es: "Volver al Inicio" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string) => {
    return translations[key]?.[language] || key;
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