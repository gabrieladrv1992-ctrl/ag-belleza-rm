import piel from '@/assets/blog/piel-satinada.webp'
import flequillo from '@/assets/blog/flequillo-verano.webp'

export default function Tendencias2027() {
  return (
    <>
      <p className="text-lg md:text-xl">“Quiero que se vea natural”. Una clienta puede estar pidiendo que se le sigan viendo las pecas. Otra quiere que el pelo se acomode sin usar el secador cada mañana. Antes de elegir la base o tomar las tijeras, vale la pena preguntar qué quiere conservar y cuánto tiempo tiene para arreglarse.</p>
      <p>Para el verano en Santiago, seleccionamos dos ideas de la prensa de belleza y las pasarelas internacionales. Son propuestas para conversar en el salón. Aún no contamos con datos sobre los servicios más pedidos en Chile en enero de 2027.</p>
      <h2 className="mt-9 font-serif text-2xl font-semibold leading-tight">Un acabado satinado que deja ver la piel</h2>
      <figure>
        <img className="h-auto w-full rounded-2xl" src={piel} width="1536" height="1024" alt="Rostro con pecas visibles sobre las mejillas y la nariz, y un reflejo suave en el pómulo." />
        <figcaption className="mt-2 text-sm text-charcoal-400">Acabado satinado con cobertura ligera y luz en el pómulo.</figcaption>
      </figure>
      <p>Entre las propuestas de maquillaje para 2027, <em>Marie Claire</em> destaca una piel con luminosidad suave. Para mostrar la diferencia entre brillo y cobertura, prueba dos acabados con la misma base y míralos junto a la clienta con luz natural.</p>
      <p>Si quiere conservar las pecas y reducir el brillo de la frente, una opción es aplicar una capa fina de base, corregir solo donde lo pida y usar polvo en el centro del rostro. Las mejillas pueden mantener su luminosidad sin agregar iluminador en toda la cara.</p>
      <h2 className="mt-9 font-serif text-2xl font-semibold leading-tight">¿Qué pasa con el flequillo cuando se seca al aire?</h2>
      <figure>
        <img className="h-auto w-full rounded-2xl" src={flequillo} width="1536" height="1024" alt="Cabello rizado recogido en un moño alto con flequillo ondulado y mechones sueltos junto a las sienes." />
        <figcaption className="mt-2 text-sm text-charcoal-400">El recogido alto deja ver la caída natural del flequillo sobre las cejas.</figcaption>
      </figure>
      <p>En los desfiles de primavera y verano de 2027 en París, <em>Vogue</em> registró flequillos rectos, ondulados y peinados hacia un lado. Para elegir el largo, observa cómo cae el cabello en seco y pregunta si la clienta suele recogerlo cuando hace calor.</p>
      <p>Si usa casco o se amarra el pelo para trabajar, ensayen el largo con una pinza antes de cortar. Así puede ver qué mechones le quedarían sobre la frente y cuáles alcanzarían a sujetarse detrás de la oreja.</p>
      <h2 className="mt-9 font-serif text-2xl font-semibold leading-tight">Una rutina sencilla detrás del maquillaje</h2>
      <p>El cuidado de la piel es una conversación aparte. La Academia Estadounidense de Dermatología propone una rutina básica de limpieza, hidratación y protección solar. Para quien pregunta por el <em>skinimalism</em>, esa es una forma concreta de explicar en qué consiste simplificar el cuidado diario.</p>
      <aside className="border-l-4 border-primary bg-secondary p-5"><strong>Una pregunta para la próxima atención</strong><br />“De esta foto, ¿qué te gustaría poder repetir en casa mañana?”. La respuesta ayuda a decidir si conviene cambiar el corte, probar otro acabado o enseñar un peinado que funcione con las herramientas que la persona ya tiene.</aside>
      <p className="text-sm text-charcoal-400">Imágenes ilustrativas generadas con inteligencia artificial para este artículo.</p>
    </>
  )
}
