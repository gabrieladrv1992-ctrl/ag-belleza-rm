import Tendencias2027 from '@/components/blog/Tendencias2027'
import flequillo from '@/assets/blog/flequillo-verano.webp'
import Honorarios2027 from '@/components/blog/Honorarios2027'
import portadaHonorarios from '@/assets/blog/honorarios-2027.webp'
import portadaSanitaria from '@/assets/blog/requisitos-sanitarios.webp'
import { placeholderTile } from '@/lib/placeholder'

const posts = [
  {
    id: 8,
    slug: 'tendencias-belleza-enero-2027',
    titulo: 'Belleza para enero de 2027: piel satinada y flequillos que se adaptan al verano',
    resumen: 'Cómo adaptar el maquillaje satinado y el flequillo a la rutina de cada clienta durante el verano en Santiago.',
    imagen: flequillo,
    Contenido: Tendencias2027,
    tituloFuentes: 'Fuentes consultadas',
    fuentes: [
      { titulo: 'Marie Claire · Previsiones de maquillaje para 2027', url: 'https://www.marieclaire.com/beauty/makeup/2027-makeup-trends/' },
      { titulo: 'Vogue · Belleza en las pasarelas de París, primavera y verano de 2027', url: 'https://www.vogue.com/article/paris-ss27-beauty-trend-report' },
      { titulo: 'Academia Estadounidense de Dermatología · Cuidados básicos de la piel', url: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget' },
    ],
    nota: 'Preparado el 28 de diciembre de 2026. Las sugerencias para la atención en el salón son propuestas editoriales.',
    categoria: 'Tendencias',
    autor: 'Equipo editorial',
    fecha: '2026-12-28',
    tiempoLectura: 2,
  },
  {
    id: 7,
    slug: 'boletas-de-honorarios-2027',
    imagen: portadaHonorarios,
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
    imagen: portadaSanitaria,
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
]

export const blogPosts = posts.map((post) => ({
  ...post,
  imagen: post.imagen ?? placeholderTile(post.categoria, post.id - 1, '900x600'),
}))
