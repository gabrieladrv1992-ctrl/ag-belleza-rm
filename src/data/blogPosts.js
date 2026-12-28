import Honorarios2027 from '@/components/blog/Honorarios2027'
import { placeholderTile } from '@/lib/placeholder'

const posts = [
  {
    id: 7,
    slug: 'boletas-de-honorarios-2027',
    titulo: 'Boletas de honorarios en 2027: ¿cuánto recibirás con la retención del 16 %?',
    resumen: 'Compara cuánto recibirás por servicio en 2026 y 2027 y cómo calcular el monto bruto para recibir $50.000 líquidos.',
    Contenido: Honorarios2027,
    fuentes: [
      { titulo: 'SII · Tasas de retención de honorarios por año', url: 'https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_7297.htm' },
      { titulo: 'SII · Retención del receptor y pago provisional del emisor', url: 'https://www.sii.cl/preguntas_frecuentes/boleta_honorario_electr/001_120_0889.htm' },
      { titulo: 'SII · Peluquero independiente que trabaja solo en su domicilio', url: 'https://www.sii.cl/preguntas_frecuentes/impuestos_mensuales/001_130_1011.htm' },
      { titulo: 'SII · Balance de la Operación Renta 2026', url: 'https://www.sii.cl/noticias/2026/070726noti01pcr.htm' },
    ],
    nota: 'Esta guía es informativa. Para resolver dudas sobre tu situación tributaria, consulta al SII o a un profesional contable.',
    categoria: 'Normativa',
    autor: 'Equipo editorial',
    fecha: '2026-12-28',
    tiempoLectura: 3,
  },
  {
    id: 1,
    slug: 'nuevas-normativas-sanitarias-2026',
    titulo: 'Requisitos sanitarios para institutos de belleza y cosmetología en Chile',
    resumen: 'Una guía inicial con fuentes oficiales sobre institutos de belleza, cosmetología y procedimientos estéticos.',
    contenido: [
      'Los requisitos dependen de los servicios que presta cada establecimiento. El Decreto 244 de 1975 regula los institutos de belleza y establecimientos similares y define el alcance de sus actividades.',
      'El Decreto 88 de 1980 regula el ejercicio de la cosmetología. Establece requisitos de autorización para ejercer y dispone que estas labores se desarrollen en establecimientos autorizados conforme a la normativa aplicable.',
      'La SEREMI de Salud Metropolitana distingue los institutos de belleza de las salas de procedimientos y señala que los procedimientos estéticos de salud deben cumplir los requisitos aplicables a estas últimas. Antes de ofrecer un servicio, consulta con la autoridad sanitaria sobre la autorización del establecimiento, las competencias del personal y las condiciones específicas que corresponden.',
      'Consulta también a la municipalidad por la patente y los requisitos del local. Esta guía es informativa y no reemplaza la revisión del caso concreto por la autoridad competente.',
    ],
    fuentes: [
      { titulo: 'Decreto 244: institutos de belleza y establecimientos similares', url: 'https://www.bcn.cl/leychile/navegar?idNorma=253946' },
      { titulo: 'Decreto 88: ejercicio de la cosmetología', url: 'https://www.bcn.cl/leychile/navegar?idNorma=253933' },
      { titulo: 'Cuenta pública SEREMI de Salud RM: establecimientos estéticos', url: 'https://seremi13.redsalud.gob.cl/wp-content/uploads/2026/01/08-07-2025_Informe_Cuenta_Publica_2025.pdf' },
      { titulo: 'Material de apoyo y trámites de la SEREMI de Salud RM', url: 'https://seremi13.redsalud.gob.cl/material-de-apoyo/' },
    ],
    categoria: 'Normativa',
    autor: 'Equipo editorial',
    fecha: '2026-11-13',
    tiempoLectura: 4,
  },
  {
    id: 4,
    slug: 'tendencias-beauty-2026',
    titulo: 'Tendencias Beauty 2026: minimalismo, skinimalism y color natural',
    resumen: 'Un repaso de las tendencias que marcarán el año en maquillaje, peluquería y cuidado de la piel.',
    contenido: [
      'El 2026 consolida el "skinimalism" como filosofía central: rutinas de piel simplificadas y maquillajes que privilegian la luminosidad natural por sobre la cobertura total.',
      'En peluquería, los tonos champagne, caramelo y castaño cálido dominan las salas de coloración, mientras que los cortes texturizados de bajo mantenimiento ganan terreno.',
      'Invitamos a nuestros socios a los próximos talleres temáticos para actualizar sus técnicas conforme a estas tendencias.',
    ],
    categoria: 'Tendencias',
    autor: 'Comisión de Formación',
    fecha: '2026-06-15',
    tiempoLectura: 5,
  },
]

export const blogPosts = posts.map((post) => ({
  ...post,
  imagen: placeholderTile(post.categoria, post.id - 1, '900x600'),
}))
