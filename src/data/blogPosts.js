import Tendencias2027 from '@/components/blog/Tendencias2027'
import flequillo from '@/assets/blog/flequillo-verano.webp'
import Honorarios2027 from '@/components/blog/Honorarios2027'
import portadaHonorarios from '@/assets/blog/honorarios-2027.webp'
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
]

export const blogPosts = posts.map((post) => ({
  ...post,
  imagen: post.imagen ?? placeholderTile(post.categoria, post.id - 1, '900x600'),
}))
