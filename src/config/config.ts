export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: string;
  authorSubtitle: string;
  seo: {
    title: string;
    description: string;
    openGraph: {
      title: string;
      description: string;
      image: string;
    };
    facebookVerification: string;
  };
  analytics: {
    metaPixelId: string;
  };
  links: {
    whatsapp: string;
    registerWebhook: string;
    circleWhatsapp: string;
    circleWebhook: string;
    claseWhatsapp: string;
    claseWebhook: string;
  };
  circle: {
    seo: {
      title: string;
      description: string;
    };
    hero: {
      title: string;
      quote: string;
      description: string;
    };
    blocksTitle: string;
    blocks: Array<{
      title: string;
      description: string;
      icon: string;
    }>;
    howItWorksTitle: string;
    howItWorks: string[];
    ui: {
      formTitle: string;
      formIntro: string;
      formLabels: {
        name: string;
        email: string;
        whatsapp: string;
        submit: string;
      };
      placeholders: {
        name: string;
        email: string;
        whatsapp: string;
      };
      errorMessage: string;
      landingLink: string;
      heroCta: string;
      backLink: string;
    };
  };

  clase: {
    fecha: string;
    seo: {
      title: string;
      description: string;
    };
    hero: {
      etiqueta: string;
      titular: string;
      subtitular: string;
      confianza: string[];
    };
    problema: {
      titular: string;
      puntos: string[];
    };
    modelo: {
      titular: string;
      parrafos: string[];
      aviso: string;
    };
    contenido: {
      titular: string;
      tarjetas: Array<{
        titulo: string;
        descripcion: string;
        etiqueta?: string;
      }>;
    };
    quienSoy: {
      titular: string;
      parrafos: string[];
    };
    paraQuien: {
      titular: string;
      siTitulo: string;
      si: string[];
      noTitulo: string;
      no: string[];
    };
    comoSigue: {
      titular: string;
      pasos: Array<{
        titulo: string;
        descripcion: string;
      }>;
      nota: string;
    };
    faq: {
      titular: string;
      items: Array<{
        pregunta: string;
        respuesta: string;
      }>;
    };
    cierre: {
      titular: string;
      subtitular: string;
    };
    legal: {
      avisos: string[];
      privacidadTexto: string;
    };
    ui: {
      cintaTexto: string;
      cintaCierre: string;
      ctaPrincipal: string;
      ctaBarra: string;
      formTitulo: string;
      formIntro: string;
      formLabels: {
        name: string;
        email: string;
        whatsapp: string;
        submit: string;
      };
      placeholders: {
        name: string;
        email: string;
        whatsapp: string;
      };
      consentimiento: string;
      errorMessage: string;
      exito: {
        titulo: string;
        descripcion: string;
        boton: string;
      };
      contadorTitulo: string;
      barraVencida: string;
      contadorVencido: string;
    };
  };
}
