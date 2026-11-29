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
  'mensualmente',
  'es mensual',
  'cada mes la',
  'próxima edición',
  'la repetimos'
];

// El PDF prohíbe nombrar al proveedor comercial final; "Sociedad VIP" sí se puede
const PROVEEDORES_PROHIBIDOS = [
  'hotmart',
  'herbalife',
  'omnilife',
  'amway',
  'zinzino',
  'tupperware'
];

const MARCAS_DE_EJEMPLO = ['netflix', 'spotify', 'amazon prime'];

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
    // El bloque legal se revisa aparte: existe justamente para negar esas promesas.
    // Se revisa toda la configuración, no solo clase: un texto suelto en seo también se publica.
    const { clase, ...configSinClase } = siteConfig;
    const { legal, ...claseSinLegal } = clase;
    const texto = todoElTexto([claseSinLegal, configSinClase]);

    for (const palabra of PROHIBIDAS) {
      expect(texto).not.toContain(palabra);
    }

    expect(texto).not.toContain('garantiz');
  });

  test('el aviso legal niega las garantías en lugar de prometerlas', () => {
    const avisos = siteConfig.clase.legal.avisos.join(' ').toLowerCase();

    expect(avisos).toContain('no se garantizan');
    expect(avisos).toContain('no es una oferta laboral');

    // Dentro del bloque legal, "garantiz" solo puede ir negado
    for (const frase of siteConfig.clase.legal.avisos) {
      if (frase.toLowerCase().includes('garantiz')) {
        expect(frase.toLowerCase()).toContain('no se garantizan');
      }
    }
  });

  test('no mencionan precios ni que la clase sea mensual', () => {
    const texto = todoElTexto(siteConfig);

    for (const palabra of FUERA_DE_LA_PAGINA) {
      expect(texto).not.toContain(palabra);
    }
  });

  test('mencionan Sociedad VIP pero nunca al proveedor del producto', () => {
    const texto = todoElTexto(siteConfig);

    expect(texto).toContain('sociedad vip');

    for (const proveedor of PROVEEDORES_PROHIBIDOS) {
      expect(texto).not.toContain(proveedor);
    }
  });

  test('las marcas de ejemplo solo aparecen donde hay un aviso al lado', () => {
    const permitido = todoElTexto([siteConfig.clase.modelo, siteConfig.clase.legal]);
    const resto = { ...siteConfig.clase };
    delete (resto as Partial<typeof siteConfig.clase>).modelo;
    delete (resto as Partial<typeof siteConfig.clase>).legal;

    for (const marca of MARCAS_DE_EJEMPLO) {
      expect(todoElTexto(resto)).not.toContain(marca);
      expect(permitido).toContain(marca);
    }
  });

  test('el aviso dice explícitamente que esas marcas no tienen relación con la clase', () => {
    const aviso = siteConfig.clase.modelo.aviso.toLowerCase();

    expect(aviso).toContain('ejemplo');
    expect(aviso).toContain('no tienen');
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
