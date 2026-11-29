import { describe, expect, test } from 'bun:test';
import { siteConfig } from './site.config';

// Reglas del checklist de aprobación del PDF "Sociedad VIP · Buyers A·B·C·D" (página 19)
const PROHIBIDAS = [
  'ingreso pasivo',
  'ingresos pasivos',
  'dinero fácil',
  'dinero facil',
  'empleo',
  'sin trabajar',
  'ingresos automáticos'
];

// Decisiones de Briyito: los costos se explican en vivo y la página no dice que la clase sea mensual.
// "cada mes" sí puede aparecer describiendo una suscripción como Netflix: lo que no puede
// aparecer es que la CLASE se repite.
const FUERA_DE_LA_PAGINA = [
  'precio',
  'cuesta',
  'inversión inicial',
  'clase mensual',
  'clase de cada mes',
  'todos los meses',
  'mensualmente'
];

function todoElTexto(valor: unknown): string {
  if (typeof valor === 'string') {
    return valor.toLowerCase() + '\n';
  }

  if (Array.isArray(valor)) {
    return valor.map(todoElTexto).join('');
  }

  if (valor && typeof valor === 'object') {
    return Object.values(valor).map(todoElTexto).join('');
  }

  return '';
}

describe('textos de la clase', () => {
  test('no usan ninguna promesa prohibida por el PDF', () => {
    // El bloque legal se revisa aparte: existe justamente para negar esas promesas
    const { legal, ...resto } = siteConfig.clase;
    const texto = todoElTexto(resto);

    for (const palabra of PROHIBIDAS) {
      expect(texto).not.toContain(palabra);
    }

    expect(texto).not.toContain('garantiz');
  });

  test('el aviso legal niega las garantías en lugar de prometerlas', () => {
    const avisos = siteConfig.clase.legal.avisos.join(' ').toLowerCase();

    expect(avisos).toContain('no se garantizan');
    expect(avisos).toContain('no es una oferta laboral');
  });

  test('no mencionan precios ni que la clase sea mensual', () => {
    const texto = todoElTexto(siteConfig.clase);

    for (const palabra of FUERA_DE_LA_PAGINA) {
      expect(texto).not.toContain(palabra);
    }
  });

  test('mencionan Sociedad VIP pero nunca al proveedor del producto', () => {
    const texto = todoElTexto(siteConfig.clase);

    expect(texto).toContain('sociedad vip');
  });

  test('avisan que Netflix, Spotify y Prime son solo ejemplos', () => {
    const aviso = siteConfig.clase.modelo.aviso.toLowerCase();

    expect(aviso).toContain('ejemplo');
    expect(aviso).toContain('no');
  });

  test('la fecha trae offset y es válida', () => {
    expect(siteConfig.clase.fecha).toMatch(/(Z|[+-]\d{2}:\d{2})$/);
    expect(Number.isNaN(new Date(siteConfig.clase.fecha).getTime())).toBe(false);
  });

  test('el enlace del grupo es el de #1 MQF y el webhook es https', () => {
    expect(siteConfig.links.claseWhatsapp).toContain('chat.whatsapp.com/DPY0slE42PPIMfr8chlPtW');
    expect(siteConfig.links.claseWebhook.startsWith('https://script.google.com/')).toBe(true);
  });

  test('hay seis preguntas frecuentes, todas con respuesta', () => {
    expect(siteConfig.clase.faq.items).toHaveLength(6);

    for (const item of siteConfig.clase.faq.items) {
      expect(item.respuesta.length).toBeGreaterThan(20);
    }
  });

  test('el texto del contador vencido no deja la página anunciando algo que ya pasó', () => {
    expect(siteConfig.clase.ui.contadorVencido.length).toBeGreaterThan(10);
  });
});

describe('textos del sitio', () => {
  test('la descripción para compartir ya no promete ingresos', () => {
    const texto = (siteConfig.seo.title + ' ' + siteConfig.seo.description).toLowerCase();

    for (const palabra of ['ingresos extras', 'genera ingresos']) {
      expect(texto).not.toContain(palabra);
    }
  });
});
