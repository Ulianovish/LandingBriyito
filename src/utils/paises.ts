// Países desde donde llega la audiencia de Mamá Que Factura.
// Colombia va primera porque es el valor por defecto del formulario.
export interface Pais {
  nombre: string;
  indicativo: string;
  bandera: string;
}

export const PAISES: Pais[] = [
  { nombre: 'Colombia', indicativo: '+57', bandera: '🇨🇴' },
  { nombre: 'Argentina', indicativo: '+54', bandera: '🇦🇷' },
  { nombre: 'Bolivia', indicativo: '+591', bandera: '🇧🇴' },
  { nombre: 'Chile', indicativo: '+56', bandera: '🇨🇱' },
  { nombre: 'Costa Rica', indicativo: '+506', bandera: '🇨🇷' },
  { nombre: 'Ecuador', indicativo: '+593', bandera: '🇪🇨' },
  { nombre: 'El Salvador', indicativo: '+503', bandera: '🇸🇻' },
  { nombre: 'España', indicativo: '+34', bandera: '🇪🇸' },
  { nombre: 'Estados Unidos', indicativo: '+1', bandera: '🇺🇸' },
  { nombre: 'Guatemala', indicativo: '+502', bandera: '🇬🇹' },
  { nombre: 'Honduras', indicativo: '+504', bandera: '🇭🇳' },
  { nombre: 'México', indicativo: '+52', bandera: '🇲🇽' },
  { nombre: 'Nicaragua', indicativo: '+505', bandera: '🇳🇮' },
  { nombre: 'Panamá', indicativo: '+507', bandera: '🇵🇦' },
  { nombre: 'Paraguay', indicativo: '+595', bandera: '🇵🇾' },
  { nombre: 'Perú', indicativo: '+51', bandera: '🇵🇪' },
  { nombre: 'Puerto Rico', indicativo: '+1787', bandera: '🇵🇷' },
  { nombre: 'República Dominicana', indicativo: '+1809', bandera: '🇩🇴' },
  { nombre: 'Uruguay', indicativo: '+598', bandera: '🇺🇾' },
  { nombre: 'Venezuela', indicativo: '+58', bandera: '🇻🇪' }
];

export const INDICATIVO_POR_DEFECTO = '+57';
