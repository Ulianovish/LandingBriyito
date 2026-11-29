import type { SiteConfig } from './config';

export const siteConfig: SiteConfig = {
  // Información básica del sitio
  name: 'Mamá Que Factura',
  description:
    'Clase gratuita para mamás que quieren emprender y necesitan entender el negocio antes de decidir.',
  url: 'https://mamaquefactura.com/',
  author: 'Briyito Barrero',
  authorSubtitle: 'Mamá Emprendedora',

  // Meta tags y SEO
  seo: {
    title: 'Clase gratuita: el negocio de membresías explicado paso a paso | Mamá Que Factura',
    description:
      'Clase online gratuita para mamás que quieren emprender y no saben por dónde empezar. Te explico, sin jerga, cómo funciona un negocio de membresías y qué tendrías que hacer tú.',
    openGraph: {
      title: 'Clase gratuita: el negocio de membresías explicado paso a paso',
      description:
        'Para mamás que quieren emprender y necesitan que se lo expliquen paso a paso. Lunes 11 de enero, 8:00 p.m.',
      image: '/og-image.jpg'
    },
    facebookVerification: '6ka7t2u3jg6z23trqaveqgr7inykz6'
  },

  // Identificador del Meta Pixel
  analytics: {
    metaPixelId: '7974826735928388'
  },

  // Enlaces importantes
  links: {
    // Embudo anterior de la masterclass, conservado por si se retoma
    whatsapp: 'https://chat.whatsapp.com/GqFsB2bbQOnBDCPrdIG8h0?mode=gi_t',
    registerWebhook:
      'https://script.google.com/macros/s/AKfycbxYNKt7CLeck5Ln6VXdVRNe1go4JT788qKJmrgQNcspXP-y2iKljdxSSLMtehDcxnysGw/exec',
    circleWhatsapp: 'https://chat.whatsapp.com/DrgkquIABsyGpIb5qOJlHd?mode=gi_t',
    circleWebhook:
      'https://script.google.com/macros/s/AKfycbyg5-E_I71ndxrjyNxc0d7WLTRvW4w_Xe6bKz3eMnIDnHzxAq43PqeEsvsv0AE9t2so/exec',
    claseWhatsapp: 'https://chat.whatsapp.com/DPY0slE42PPIMfr8chlPtW?mode=gi_t',
    claseWebhook:
      'https://script.google.com/macros/s/AKfycbyg5-E_I71ndxrjyNxc0d7WLTRvW4w_Xe6bKz3eMnIDnHzxAq43PqeEsvsv0AE9t2so/exec'
  },

  // Textos de las clases

  // Textos de secciones

  // Configuración de fechas

  // Textos de botones y formularios

  // Página del Círculo de Crecimiento
  circle: {
    seo: {
      title: 'Círculo de Crecimiento | Mamá Que Factura',
      description:
        'Un espacio gratuito de mentalidad y marca personal para emprender por internet, con clases en vivo.'
    },
    hero: {
      title: 'Círculo de <br /> Crecimiento.',
      quote:
        'No te preguntes si tienes motivación. Pregúntate si tiene sentido crecer internamente para poder emprender.',
      description: `Un espacio gratuito para crecer por dentro y poder emprender por internet.<br /><br />
                Nos vemos en clases en vivo, trabajamos tu mentalidad y tu marca personal, y cada clase
                deja una tarea. Acá no se trata de motivación, se trata de compromiso.`
    },
    blocksTitle: 'Qué vas a encontrar',
    blocks: [
      {
        title: 'PRINCIPIOS',
        description:
          'Principios para elevar tu nivel de conciencia, empezando por el más poderoso: todo es percepción.',
        icon: 'learn'
      },
      {
        title: 'MARCA PERSONAL',
        description:
          'Los 5 pasos de la marca personal, desde tus dones y talentos hasta el apalancamiento.',
        icon: 'store'
      },
      {
        title: 'REPUTACIÓN',
        description:
          'Tu reputación es tu marca. Qué flores quieres en tu ramo y con quién te asocias.',
        icon: 'trophy'
      },
      {
        title: 'COMPROMISO',
        description: 'Tareas entre clases y un contexto de personas que van por el mismo camino.',
        icon: 'rocket'
      }
    ],
    howItWorksTitle: 'Cómo funciona',
    howItWorks: [
      'Las clases son en vivo y gratuitas.',
      'Te comprometes a asistir y a hacer la tarea.',
      'La fecha y la hora se avisan en el grupo de WhatsApp.'
    ],
    ui: {
      formTitle: 'Únete al Círculo',
      formIntro: 'Déjame tus datos y te llevo al grupo de WhatsApp.',
      formLabels: {
        name: 'Nombre',
        email: 'Email',
        whatsapp: 'WhatsApp (con indicativo país)',
        submit: 'QUIERO ENTRAR AL CÍRCULO'
      },
      placeholders: {
        name: 'Tu nombre completo',
        email: 'tu@email.com',
        whatsapp: '+57 300 000 0000'
      },
      errorMessage: 'No pudimos guardar tu registro. Inténtalo otra vez en un momento.',
      landingLink: '¿Quieres trabajar tu mentalidad? Entra al Círculo de Crecimiento',
      heroCta: 'Quiero entrar',
      backLink: 'Volver al inicio'
    }
  },

  // Página de la clase gratuita (portada)
  clase: {
    // Hora de Colombia (UTC-5). Cambiar esta línea cambia el contador y la fecha escrita.
    fecha: '2027-01-11T20:00:00-05:00',
    seo: {
      title: 'Clase gratuita: el negocio de membresías explicado paso a paso | Mamá Que Factura',
      description:
        'Clase online gratuita para mamás que quieren emprender y no saben por dónde empezar. Lunes 11 de enero, 8:00 p.m. hora de Colombia.'
    },
    hero: {
      etiqueta: 'Clase online gratuita',
      titular: 'Quieres emprender, pero no sabes por dónde empezar.',
      subtitular: `En esta clase te explico, paso a paso y sin lenguaje técnico, cómo funciona un negocio de
                membresías: qué se vende, quién produce el producto y qué tendrías que hacer tú. Sin crear
                un producto propio.`,
      confianza: ['100% gratis', 'Online y en vivo', 'El enlace te llega por WhatsApp']
    },
    problema: {
      titular: 'No es que no te esfuerces. Es que nadie te ha explicado el negocio completo.',
      puntos: [
        'Ves mil ideas por internet y ninguna te dice con qué compararlas.',
        'Entre la tecnología, los anuncios y la idea de vender, terminas abrumada antes de empezar.',
        'Nadie te muestra el mapa completo: qué se vende, a quién, y qué responsabilidades asumes.'
      ]
    },
    modelo: {
      titular: 'El modelo que ya usas todos los días, visto desde el otro lado.',
      parrafos: [
        `Pagas Netflix, Spotify o Amazon Prime y no piensas en ello: cada mes recibes un servicio y
                 decides si sigues. Eso es un negocio de membresías, y del lado de adentro también hay
                 personas trabajando.`,
        `En la clase te muestro cómo funciona por dentro, con un producto que ya existe y que alguien
                 más produce. Tú no tienes que inventar nada ni fabricar nada.`
      ],
      aviso:
        'Netflix, Spotify y Amazon Prime se mencionan solo como ejemplos conocidos del modelo. No tienen ninguna relación con esta clase.'
    },
    contenido: {
      titular: 'Qué vas a ver en la clase',
      tarjetas: [
        {
          titulo: 'QUÉ ES',
          descripcion:
            'Qué es un negocio de membresías y por qué funciona, explicado con ejemplos de todos los días.'
        },
        {
          titulo: 'QUÉ SE VENDE',
          descripcion:
            'Qué se vende exactamente y quién produce el producto, para que sepas con qué estás trabajando.'
        },
        {
          titulo: 'QUÉ HARÍAS TÚ',
          descripcion:
            'Tu papel, en tareas concretas: qué harías tú y qué hace la estructura que ya existe.'
        },
        {
          titulo: 'CÓMO SE DECIDE',
          etiqueta: 'Oportunidad opcional',
          descripcion:
            'Al final te presento Sociedad VIP y te explico las condiciones. Decides después, con la información completa y sin presión.'
        }
      ]
    },
    quienSoy: {
      titular: 'Quién te lo va a explicar',
      parrafos: [
        `Soy <strong>Briyito Barrero</strong>. Ingeniera, gerente de proyectos enfocada en finanzas,
                 coach de mamás y, sobre todo, mamá de dos hijas.`,
        `Detrás de Mamá Que Factura y del Círculo de Crecimiento estoy yo, explicando las cosas como me
                 habría gustado que me las explicaran: despacio, completas y sin venderte humo.`
      ]
    },
    paraQuien: {
      titular: 'Para quién es esta clase',
      siTitulo: 'Es para ti si…',
      si: [
        'Quieres emprender y necesitas que te expliquen el negocio completo antes de decidir.',
        'Prefieres entender bien una cosa que perseguir diez ideas a la vez.',
        'Puedes dedicarle tiempo real, aunque sea con los niños dormidos.',
        'Quieres saber qué se espera de ti antes de comprometerte con nada.'
      ],
      noTitulo: 'No es para ti si…',
      no: [
        'Buscas algo que funcione solo, sin que tengas que hacer nada.',
        'Esperas resultados inmediatos en los primeros días.',
        'No quieres conocer las condiciones ni hacer preguntas incómodas.',
        'Buscas un trabajo con sueldo fijo: esto no lo es.'
      ]
    },
    comoSigue: {
      titular: 'Qué pasa cuando dejas tus datos',
      pasos: [
        {
          titulo: 'Dejas tus datos',
          descripcion: 'Nombre, correo y WhatsApp. Nada más.'
        },
        {
          titulo: 'Entras al grupo',
          descripcion: 'Se abre el grupo de WhatsApp donde estamos todas las que vamos a la clase.'
        },
        {
          titulo: 'Recibes el enlace',
          descripcion:
            'Ahí te llegan los recordatorios y el enlace para conectarte el día de la clase.'
        }
      ],
      nota: 'No se te pide ninguna compra para asistir.'
    },
    faq: {
      titular: 'Preguntas frecuentes',
      items: [
        {
          pregunta: '¿Necesito experiencia?',
          respuesta:
            'No. La clase empieza desde cero y sin lenguaje técnico. Si sabes usar WhatsApp, puedes seguirla.'
        },
        {
          pregunta: '¿Tengo que crear un producto?',
          respuesta:
            'No. El producto ya existe y lo produce alguien más. En la clase te explico cuál es el modelo y cómo funciona por dentro.'
        },
        {
          pregunta: '¿Cuánto dura la clase?',
          respuesta:
            'Alrededor de 90 minutos, en vivo y por internet. Puedes conectarte desde el celular.'
        },
        {
          pregunta: '¿Qué pasa después de la clase?',
          respuesta:
            'Al final te presento Sociedad VIP, que es la estructura comercial con la que yo trabajo. Es opcional: te explico las condiciones en vivo y tú decides libremente.'
        },
        {
          pregunta: '¿Tiene algún costo?',
          respuesta:
            'La clase es gratuita y no se te pide ninguna compra para asistir ni para quedarte hasta el final.'
        },
        {
          pregunta: '¿Y si no puedo conectarme ese día?',
          respuesta:
            'Entra igual al grupo de WhatsApp: ahí comparto los recordatorios y la información de lo que viene.'
        }
      ]
    },
    cierre: {
      titular: 'Nos vemos en la clase',
      subtitular:
        'Déjame tus datos y te llevo al grupo de WhatsApp, donde te comparto el enlace y los recordatorios.'
    },
    legal: {
      avisos: [
        'Esta es una clase formativa sobre una oportunidad empresarial. No se garantizan ventas, clientes ni resultados económicos.',
        'No es una oferta laboral ni una propuesta de trabajo con sueldo.',
        'Netflix, Spotify y Amazon Prime se mencionan como ejemplos educativos del modelo de membresías y no tienen relación con esta clase.'
      ],
      privacidadTexto: 'Política de privacidad y tratamiento de datos'
    },
    ui: {
      cintaTexto: 'Clase online gratuita y en vivo',
      cintaCierre: 'Te llega el enlace por WhatsApp',
      ctaPrincipal: 'QUIERO MI CUPO GRATIS',
      ctaBarra: 'QUIERO MI CUPO',
      formTitulo: 'Reserva tu cupo',
      formIntro: 'Te llevo al grupo de WhatsApp con el enlace de la clase.',
      formLabels: {
        name: 'Nombre',
        email: 'Correo',
        whatsapp: 'Tu WhatsApp',
        submit: 'QUIERO MI CUPO GRATIS'
      },
      placeholders: {
        name: 'Tu nombre completo',
        email: 'tu@correo.com',
        whatsapp: '300 000 0000'
      },
      consentimiento:
        'Al registrarte recibirás los detalles de la clase y, después, correos de Mamá Que Factura. Puedes salirte cuando quieras.',
      errorMessage: 'No pudimos guardar tu registro. Inténtalo otra vez en un momento.',
      exito: {
        titulo: '¡Listo! Tu cupo está reservado',
        descripcion:
          'Ahora entra al grupo de WhatsApp: ahí te comparto el enlace de la clase y los recordatorios.',
        boton: 'ENTRAR AL GRUPO DE WHATSAPP'
      },
      contadorTitulo: 'La clase comienza en',
      barraVencida: 'Próxima clase por anunciar',
      contadorVencido:
        'La próxima clase se anuncia en el grupo de WhatsApp. Déjame tus datos y te aviso.'
    }
  }
};
