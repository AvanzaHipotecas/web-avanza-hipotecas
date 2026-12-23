import React from 'react';
import { Helmet } from 'react-helmet';
import { Clock, Tag, ArrowRight, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const HipotecaFijaVariableMixtaPage = () => {
  const navigate = useNavigate();

  const scrollToContact = () => {
    navigate('/');
    setTimeout(() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const faqs = [
    {
      question: '¿Qué hipoteca es mejor en 2026: fija, variable o mixta?',
      answer: 'No existe una respuesta universal. Depende de tu perfil, tu tolerancia al riesgo y cuánto tiempo llevarás pagando la hipoteca. Si priorizas la estabilidad y no quieres sorpresas en la cuota, la fija es la opción más segura. Si puedes asumir variaciones en la cuota, la variable puede encajar, sabiendo que el euríbor puede subir o bajar en cada revisión. La mixta es un término medio: te asegura una cuota fija durante los primeros años y luego entra a tipo variable cuando ya llevas buena parte amortizada.',
    },
    {
      question: '¿Vale la pena firmar una hipoteca fija con el euríbor en el 3,3 %?',
      answer: 'Depende de tu perfil y de las ofertas que consigas. Según el Banco de España, la media mensual del euríbor a 12 meses fue del 3,314 % en noviembre de 2026, frente al 3,239 % de octubre. En una hipoteca variable ese índice se suma al diferencial del banco y se revisa cada 6 o 12 meses, de modo que la cuota puede subir o bajar. La hipoteca fija elimina ese riesgo, como se vio en 2022-2023, cuando el euríbor superó el 4%. Lo recomendable es comparar el tipo fijo y el variable que te ofrezcan en ese momento y valorar si necesitas una cuota que no cambie, sobre todo si tu horizonte es largo (más de 15 años).',
    },
    {
      question: '¿Qué pasa si firmo una hipoteca variable y el euríbor sube mucho?',
      answer: 'Tu cuota mensual subirá, porque el tipo de interés de tu hipoteca se revisa periódicamente (generalmente cada 6 o 12 meses) según el euríbor publicado en ese momento. Si la subida es importante, como ocurrió entre 2022 y 2023, el incremento puede ser de varios cientos de euros al mes. Para evitarlo tienes dos opciones: negociar con tu banco un cambio a tipo fijo (novación) o cambiar a otro banco con mejores condiciones (subrogación). Avanza Hipotecas te ayuda en ambos casos.',
    },
    {
      question: '¿Puedo cambiar el tipo de mi hipoteca una vez firmada?',
      answer: 'Sí. Tienes dos vías: la novación, que es modificar las condiciones con tu banco actual, y la subrogación, que consiste en trasladar la hipoteca a otro banco con mejores condiciones. Ambas opciones te permiten pasar de variable a fijo, de fijo a variable o cambiar cualquier condición del préstamo. En la subrogación, los costes son principalmente la tasación y, si tu contrato la prevé, una posible comisión de subrogación; la notaría y el registro los paga el banco nuevo. El proceso tiene plazos definidos por ley.',
    },
  ];

  const schemaFAQ = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const comparativa = [
    { aspecto: 'Cuota mensual', fija: 'Siempre igual', variable: 'Cambia cada 6-12 meses', mixta: 'Fija al inicio, variable después' },
    { aspecto: 'Tipo de interés', fija: 'Fijo durante todo el préstamo', variable: 'Euríbor + diferencial', mixta: 'Fijo (primeros años) + variable (resto)' },
    { aspecto: 'Riesgo de subida', fija: 'Ninguno', variable: 'Alto si el euríbor sube', mixta: 'Bajo al inicio; moderado al final' },
    { aspecto: 'Cuota inicial', fija: 'Depende del tipo fijo que ofrezca la entidad', variable: 'Depende del euríbor y del diferencial', mixta: 'Depende del tipo fijo inicial que ofrezca la entidad' },
    { aspecto: 'Ventajas', fija: 'Cuota estable y previsible; ideal para planificar a largo plazo', variable: 'Te beneficias de las bajadas del euríbor', mixta: 'Estabilidad durante el tramo fijo' },
    { aspecto: 'Inconvenientes', fija: 'No te beneficias de las bajadas del euríbor', variable: 'Cuota incierta: puede subir con el euríbor; más difícil de planificar', mixta: 'Incertidumbre al pasar al tramo variable' },
    { aspecto: 'Comisión por amortización anticipada', fija: 'El máximo legal es más alto que en la variable', variable: 'El máximo legal es más bajo que en la fija', mixta: 'Según el tramo (fijo o variable) en que estés' },
    { aspecto: 'Ideal para...', fija: 'Perfil conservador, plazo largo', variable: 'Perfil dinámico, plazo corto-medio', mixta: 'Perfil intermedio, plazo medio-largo' },
  ];

  return (
    <>
      <Helmet>
        <title>Hipoteca fija, variable o mixta 2026: guía completa | Avanza Hipotecas</title>
        <meta name="description" content="¿No sabes si elegir hipoteca fija, variable o mixta en 2026? Te explicamos las diferencias y cuál se adapta mejor a tu situación. Consulta gratis." />
        <meta property="og:title" content="Hipoteca fija, variable o mixta 2026: guía completa | Avanza Hipotecas" />
        <meta property="og:description" content="¿No sabes si elegir hipoteca fija, variable o mixta en 2026? Te explicamos las diferencias y cuál se adapta mejor a tu situación. Consulta gratis." />
        <meta property="og:url" content="https://avanzahipotecas.es/blog/hipoteca-fija-variable-mixta-2026" />
        <meta property="og:image" content="https://avanzahipotecas.es/og-image.jpg" />
        <meta property="og:type" content="article" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://avanzahipotecas.es/blog/hipoteca-fija-variable-mixta-2026" />
        <script type="application/ld+json">{JSON.stringify(schemaFAQ)}</script>
      </Helmet>

      {/* ── HERO ── */}
      <section className="pt-24 bg-white">
        <div className="relative h-72 md:h-96 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=75&fm=webp"
            alt="Persona revisando opciones de hipoteca en documentos financieros"
            className="w-full h-full object-cover"
            width="1200"
            height="400"
            fetchpriority="high"
          />
          <div className="absolute inset-0 bg-[#1A3C40]/70" />
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-10">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Tag className="w-3 h-3" /> Guías
                </span>
                <span className="text-white/70 text-sm flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 10 min de lectura
                </span>
                <span className="text-white/70 text-sm">Actualizado en diciembre de 2026</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl">
                Hipoteca fija, variable o mixta en 2026: ¿cuál te conviene?
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTENIDO ── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">

            <Link to="/blog" className="inline-flex items-center gap-2 text-[#2EBFA5] font-medium mb-10 hover:underline">
              <ArrowLeft className="w-4 h-4" /> Volver al blog
            </Link>

            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">

              {/* ── INTRO ── */}
              <p className="text-xl text-gray-600 font-medium leading-relaxed">
                La primera pregunta que aparece cuando decides pedir una hipoteca es casi siempre la misma: <strong>¿fija, variable o mixta?</strong> Parece una decisión técnica, pero en realidad es una de las más importantes que tomarás en toda la vida del préstamo. Una elección acertada puede ahorrarte decenas de miles de euros. Una elección equivocada puede obligarte a pagar de más durante años.
              </p>
              <p>
                En este artículo te explicamos cómo funciona cada modalidad, cuáles son sus ventajas e inconvenientes reales, qué está pasando con el euríbor en 2026 y, sobre todo, qué opción encaja mejor con distintos perfiles de comprador. Y si al final de la lectura sigues con dudas, hay buenas noticias: una hipoteca no es irreversible.
              </p>

              {/* ── 1. FIJA ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Hipoteca fija: estabilidad ante todo</h2>
              <p>
                En una hipoteca a tipo fijo, el interés que pagas no cambia en toda la vida del préstamo. Si firmas a un tipo fijo determinado, pagarás exactamente ese mismo porcentaje el primer mes y el último, independientemente de lo que haga el euríbor o los mercados financieros. Tu cuota mensual es constante desde el primer día hasta que terminas de pagar.
              </p>
              <p>
                Este modelo tiene una ventaja evidente: la <strong>previsibilidad total</strong>. Sabes exactamente cuánto vas a pagar cada mes, lo que facilita la planificación económica familiar. No te afectan las subidas de tipos ni los vaivenes del mercado. En los momentos de inestabilidad financiera —como los que vivimos entre 2022 y 2023, cuando el euríbor superó el 4%— los titulares de hipotecas fijas no notaron absolutamente nada en su cuota.
              </p>
              <p>
                Esa previsibilidad tiene una contrapartida: si el euríbor baja, tu cuota no se beneficia. Comparar la oferta fija y la variable que te presenten en el momento de la firma permite saber cuánto cuesta esa certeza en tu caso concreto.
              </p>

              <div className="not-prose space-y-3 my-4">
                <p className="text-sm font-semibold text-[#1A3C40] mb-2">La hipoteca fija es ideal si...</p>
                {[
                  'Prefieres saber exactamente lo que pagarás cada mes sin sorpresas',
                  'Tu presupuesto mensual está muy ajustado y no puedes asumir variaciones',
                  'Vas a contratar una hipoteca a más de 20 años',
                  'Piensas que los tipos de interés pueden volver a subir en el futuro',
                  'Tienes aversión al riesgo financiero',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 bg-[#E9ECEF] rounded-xl px-5 py-3">
                    <CheckCircle className="w-5 h-5 text-[#2EBFA5] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              {/* ── 2. VARIABLE ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Hipoteca variable: el euríbor como protagonista</h2>
              <p>
                La hipoteca variable funciona diferente. Su tipo de interés se compone de dos partes: un <strong>diferencial fijo</strong> (por ejemplo, +0,75%) que fija el banco al contratar, y el <strong>euríbor</strong>, que es el índice de referencia que fluctúa con el mercado. La suma de ambos determina el tipo que pagas en cada período de revisión, que habitualmente es cada 6 o 12 meses.
              </p>
              <p>
                El euríbor es el tipo al que los bancos europeos se prestan dinero entre sí. Su evolución depende de las condiciones del mercado interbancario europeo y de la política monetaria del Banco Central Europeo (BCE). Esta dependencia es la clave para entender el riesgo de una hipoteca variable.
              </p>
              <p>
                En épocas de euríbor bajo, la hipoteca variable es claramente la opción más económica. Los años previos a 2022, con el euríbor en negativo, muchos titulares de hipotecas variables pagaban cuotas ridículamente bajas. Pero cuando el euríbor se disparó desde el 0% hasta el 4,16% en apenas 18 meses, muchas familias vieron cómo su cuota mensual subía entre 200 y 400 euros de golpe.
              </p>
              <p>
                Según el Banco de España, la media mensual del euríbor a 12 meses en noviembre de 2026 fue del <strong>3,314 %</strong>. Con un diferencial de, por ejemplo, +0,75 %, el tipo efectivo resultante sería del 4,064 %. En cada revisión, la cuota se recalcula con el euríbor que corresponda en ese momento: puede bajar si el índice baja y subir si sube. Por eso conviene valorar si tu presupuesto podría asumir una subida de cuota.
              </p>

              <div className="not-prose space-y-3 my-4">
                <p className="text-sm font-semibold text-[#1A3C40] mb-2">La hipoteca variable es ideal si...</p>
                {[
                  'Tienes capacidad financiera para absorber posibles subidas de cuota',
                  'El plazo de la hipoteca es corto o medio (menos de 15 años)',
                  'Aceptas que el euríbor puede subir o bajar en cada revisión sin que tu economía se resienta',
                  'Tienes previsto amortizar capital anticipadamente de forma periódica',
                  'Prefieres pagar menos al inicio aunque asumas algo de incertidumbre',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 bg-[#E9ECEF] rounded-xl px-5 py-3">
                    <CheckCircle className="w-5 h-5 text-[#2EBFA5] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              {/* ── 3. MIXTA ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Hipoteca mixta: lo mejor de los dos mundos</h2>
              <p>
                La hipoteca mixta combina las dos modalidades anteriores en un mismo préstamo. Durante un período inicial —habitualmente entre 5 y 15 años— el tipo es fijo. A partir de ahí, el préstamo pasa a tipo variable referenciado al euríbor más un diferencial.
              </p>
              <p>
                Esta estructura tiene una lógica financiera clara: los primeros años de una hipoteca son los de mayor exposición al riesgo, porque el capital pendiente es elevado y la parte de intereses en cada cuota representa una proporción muy alta del pago total. Al fijar el tipo durante esa etapa inicial, se elimina el riesgo en el momento más crítico. Cuando el préstamo entra en la fase variable, el capital pendiente ya es menor y las oscilaciones del euríbor tienen un impacto más limitado en la cuota.
              </p>
              <p>
                El tipo fijo inicial de una hipoteca mixta puede ser <strong>más bajo que el de una hipoteca fija pura</strong>, lo que puede traducirse en una cuota inicial menor. Conviene comparar ambas ofertas en el momento de la firma.
              </p>
              <p>
                El inconveniente: si el euríbor vuelve a subir significativamente al final del período fijo, la cuota variable puede resultar más alta de lo esperado. Por eso es importante valorar bien el plazo del tramo fijo y la proyección del diferencial antes de firmar.
              </p>

              {/* ── 4. TABLA COMPARATIVA ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Tabla comparativa: fija vs. variable vs. mixta</h2>

              <div className="not-prose bg-white border border-gray-200 rounded-2xl overflow-hidden my-4">
                <div className="bg-[#1A3C40] text-white px-6 py-3">
                  <div className="grid grid-cols-4 text-sm font-bold gap-2">
                    <span>Aspecto</span>
                    <span>Fija</span>
                    <span>Variable</span>
                    <span>Mixta</span>
                  </div>
                </div>
                <div className="divide-y divide-gray-100">
                  {comparativa.map((row, i) => (
                    <div key={i} className="grid grid-cols-4 text-sm gap-2">
                      <div className="px-4 py-3 font-medium text-gray-700 bg-gray-50">{row.aspecto}</div>
                      <div className="px-3 py-3 text-gray-700 text-xs leading-snug">{row.fija}</div>
                      <div className="px-3 py-3 text-gray-700 text-xs leading-snug">{row.variable}</div>
                      <div className="px-3 py-3 text-gray-700 text-xs leading-snug">{row.mixta}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── 5. EURÍBOR 2026 ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">El euríbor en 2026: dónde está</h2>
              <p>
                Para elegir entre una hipoteca variable y las alternativas conviene conocer en qué nivel está el euríbor, porque es el índice que se suma al diferencial del banco en una hipoteca variable.
              </p>
              <p>
                Según el Banco de España, la media mensual del euríbor a 12 meses fue del <strong>3,314 %</strong> en noviembre de 2026, frente al 3,239 % de octubre. Como referencia histórica, el euríbor a 12 meses alcanzó el 4,16% en octubre de 2023.
              </p>
              <p>
                Este artículo no incluye previsiones sobre su evolución. Lo útil es valorar qué pasaría con tu cuota si el índice subiera o bajara. En una <strong>variable</strong>, la cuota se actualiza en cada revisión con el euríbor de ese momento. En una <strong>fija</strong>, la cuota no depende del euríbor. En una <strong>mixta</strong>, no depende de él durante el tramo fijo y sí a partir de la primera revisión posterior.
              </p>

              {/* ── 6. EJEMPLO REAL ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Ejemplo ilustrativo: la misma hipoteca con las tres modalidades</h2>
              <p>
                Imaginemos una persona que quiere comprar una vivienda de 250.000 €. La entidad financia el 80% del valor, por lo que necesita una hipoteca de 200.000 € a 25 años, con ingresos estables, contrato indefinido y sin deudas. Los tipos fijo y mixto de la tabla son supuestos para ilustrar cómo cambia la cuota y no corresponden a ninguna oferta. El tipo variable parte del euríbor a 12 meses de noviembre de 2026 (3,314 %) más un diferencial supuesto del 0,75 %.
              </p>

              <div className="not-prose bg-white border border-gray-200 rounded-2xl overflow-hidden my-4">
                <div className="bg-[#1A3C40] text-white px-6 py-4">
                  <p className="font-bold">Ejemplo ilustrativo: 200.000 € a 25 años (tipos supuestos)</p>
                </div>
                <div className="divide-y divide-gray-100">
                  {[
                    {
                      tipo: 'Hipoteca fija',
                      color: 'bg-blue-50',
                      items: [
                        { label: 'Tipo de interés (supuesto)', value: '3,50% fijo' },
                        { label: 'Cuota mensual', value: '1.001 €/mes', highlight: true },
                        { label: 'Cuota en 5 años', value: '1.001 €/mes (siempre igual)' },
                        { label: 'Intereses totales estimados', value: '~100.400 €' },
                        { label: 'Riesgo de subida', value: 'Ninguno' },
                      ],
                    },
                    {
                      tipo: 'Hipoteca variable',
                      color: 'bg-amber-50',
                      items: [
                        { label: 'Tipo de interés', value: 'Euríbor (3,314%) + 0,75% = 4,064%' },
                        { label: 'Cuota mensual inicial', value: '1.063 €/mes', highlight: true },
                        { label: 'Cuota si el euríbor sube 1 punto', value: '~1.177 €/mes (+114 €)' },
                        { label: 'Cuota si el euríbor baja 1 punto', value: '~955 €/mes (−108 €)' },
                        { label: 'Riesgo de subida', value: 'Depende de la evolución del euríbor' },
                      ],
                    },
                    {
                      tipo: 'Hipoteca mixta',
                      color: 'bg-[#2EBFA5]/5',
                      items: [
                        { label: 'Tipo fijo (primeros 10 años, supuesto)', value: '3,00%' },
                        { label: 'Cuota primeros 10 años', value: '948 €/mes', highlight: true },
                        { label: 'Tipo variable (años 11-25)', value: 'Euríbor + diferencial (según el mercado en ese momento)' },
                        { label: 'Diferencia vs. fija (10 años)', value: '~6.300 € menos' },
                        { label: 'Riesgo de subida', value: 'Bajo al inicio; moderado al final' },
                      ],
                    },
                  ].map((block, bi) => (
                    <div key={bi} className={`${block.color} px-6 py-4`}>
                      <p className="font-bold text-[#1A3C40] text-sm mb-3">{block.tipo}</p>
                      <div className="space-y-2">
                        {block.items.map((item, ii) => (
                          <div key={ii} className={`flex flex-col sm:flex-row sm:justify-between sm:items-center px-3 py-2 rounded-lg gap-1 ${item.highlight ? 'bg-[#1A3C40]/10' : 'bg-white/60'}`}>
                            <p className={`text-xs ${item.highlight ? 'font-bold text-[#1A3C40]' : 'text-gray-600'}`}>{item.label}</p>
                            <span className={`font-semibold whitespace-nowrap text-xs ${item.highlight ? 'text-[#1A3C40]' : 'text-gray-700'}`}>{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p>
                El ejemplo muestra cómo cambia la cuota según la modalidad y los tipos aplicados: la fija mantiene la misma cuota durante todo el préstamo, la variable la modifica en cada revisión y la mixta la mantiene durante el tramo fijo. Con otros tipos, el resultado sería distinto.
              </p>
              <p>
                ¿Cuál es la decisión correcta? Depende de tu tolerancia al riesgo, tus planes a largo plazo y tu capacidad de absorber variaciones. Por eso en Avanza Hipotecas no damos una respuesta estándar: analizamos cada caso individualmente y buscamos las mejores condiciones en función del perfil real de cada cliente. También puedes usar nuestro <Link to="/simulador" className="text-[#2EBFA5] font-medium hover:underline">simulador de hipoteca</Link> para hacerte una idea rápida de las cuotas.
              </p>

              {/* ── 7. Y SI ME EQUIVOCO ── */}
              <div className="not-prose bg-[#E9ECEF] rounded-2xl p-6 my-6">
                <div className="flex items-start gap-3 mb-3">
                  <AlertCircle className="w-6 h-6 text-[#2EBFA5] flex-shrink-0 mt-0.5" />
                  <h2 className="text-xl font-bold text-[#1A3C40]">¿Y si me equivoco? No pasa nada</h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Una de las creencias más extendidas sobre las hipotecas es que la decisión que tomas al firmar es definitiva para siempre. No es así. El marco legal español prevé dos mecanismos que te permiten modificar las condiciones de tu hipoteca en cualquier momento de la vida del préstamo.
                </p>
                <div className="space-y-3 mb-4">
                  <div className="bg-white rounded-xl px-5 py-4">
                    <p className="font-bold text-[#1A3C40] text-sm mb-1">Novación: cambia las condiciones con tu banco actual</p>
                    <p className="text-gray-600 text-sm leading-relaxed">Si quieres pasar de variable a fijo (o viceversa), ampliar el plazo o bajar el tipo de interés, puedes negociar directamente con tu banco sin cambiar de entidad. Se llama novación hipotecaria y es la vía más rápida, aunque el resultado depende de lo que esté dispuesto a ofrecerte tu banco.</p>
                  </div>
                  <div className="bg-white rounded-xl px-5 py-4">
                    <p className="font-bold text-[#1A3C40] text-sm mb-1">Subrogación: traslada tu hipoteca a otro banco con mejores condiciones</p>
                    <p className="text-gray-600 text-sm leading-relaxed">Si tu banco no quiere o no puede mejorar las condiciones, puedes cambiar a otra entidad financiera a través de una subrogación hipotecaria. El préstamo se traslada con el mismo capital pendiente pero con nuevas condiciones —habitualmente un tipo de interés más bajo— y los gastos notariales los asume el banco receptor.</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  En Avanza Hipotecas gestionamos ambas opciones para nuestros clientes. Si firmaste una hipoteca variable y el euríbor vuelve a subir, si conseguiste un tipo fijo alto y ahora el mercado ofrece algo mejor, o simplemente quieres revisar si tus condiciones siguen siendo competitivas, podemos analizarlo sin coste ni compromiso.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/subrogacion-hipotecaria" className="inline-flex items-center gap-2 bg-[#2EBFA5] text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#25a28b] transition-colors">
                    Subrogación hipotecaria <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/cambio-hipoteca" className="inline-flex items-center gap-2 bg-white border border-[#2EBFA5] text-[#2EBFA5] px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#2EBFA5]/5 transition-colors">
                    Cambio de hipoteca <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* ── 8. POR QUÉ UN BRÓKER ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Por qué un bróker hipotecario puede conseguirte mejores condiciones</h2>
              <p>
                Cuando una persona va directamente a su banco a pedir una hipoteca, negocia en desventaja. El banco sabe que probablemente no recibió oferta de otra entidad. Sabe que el cliente no tiene información completa sobre lo que el mercado ofrece en ese momento. Y sabe que el proceso de comparar por su cuenta es largo y complicado. En ese escenario, la entidad tiene todo el poder de negociación.
              </p>
              <p>
                Un bróker hipotecario como Avanza Hipotecas cambia esa ecuación. Trabajamos con más de 20 entidades financieras y tenemos acceso a condiciones y tipos preferentes que no se publican en las webs oficiales de los bancos. Cuando buscamos hipoteca para un cliente, presentamos su perfil simultáneamente en varias entidades y generamos una competencia real. El resultado son ofertas que el cliente nunca obtendría yendo por su cuenta.
              </p>
              <p>
                Esto aplica igualmente a las tres modalidades de hipoteca. Si quieres la mejor hipoteca fija del mercado, la mejor variable con el diferencial más bajo, o la mixta con el período fijo más largo a un tipo competitivo, nosotros buscamos la opción concreta que mejor encaja con tu situación.
              </p>
              <p>
                El estudio inicial es gratuito y sin compromiso. Antes de contratar nuestros servicios te informamos por escrito de nuestros honorarios. También puedes iniciar el proceso usando nuestra <Link to="/hipoteca-100" className="text-[#2EBFA5] font-medium hover:underline">página de hipotecas con financiación hasta el 100%</Link> si buscas opciones de financiación total.
              </p>

              {/* ── FAQ ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Preguntas frecuentes</h2>

              {faqs.map((faq, i) => (
                <div key={i}>
                  <h3 className="text-lg font-bold text-[#1A3C40] mt-4 mb-2">{faq.question}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              ))}

              {/* ── CONCLUSIÓN ── */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">La decisión es tuya, pero no tienes que tomarla solo</h2>
              <p>
                Hipoteca fija, variable o mixta: no hay una respuesta correcta universal. Hay una respuesta correcta para tu situación concreta, tu perfil económico y tus planes de futuro. Lo que sí está claro es que tomar esa decisión con información incompleta o sin comparar el mercado puede costarte mucho dinero.
              </p>
              <p>
                En Avanza Hipotecas hacemos ese trabajo por ti. Analizamos tu perfil, accedemos a las mejores condiciones de más de 20 entidades y te presentamos una comparativa clara y honesta. Sin presiones y sin jerga técnica innecesaria. El estudio inicial es gratuito y sin compromiso. Antes de contratar nuestros servicios te informamos por escrito de nuestros honorarios. Y si más adelante las condiciones del mercado mejoran, también podemos ayudarte a renegociar o cambiar de banco.
              </p>
            </div>

            {/* ── CTA FINAL ── */}
            <div className="mt-14 bg-[#1A3C40] text-white rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-3">¿Te ayudamos a elegir la mejor hipoteca?</h3>
              <p className="text-gray-300 mb-6">El estudio es gratuito y sin compromiso. Un experto te llama en menos de 24 horas para analizar tu caso.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button onClick={scrollToContact} className="bg-[#2EBFA5] hover:bg-[#25a28b] text-white font-semibold px-8 py-3 text-lg flex items-center gap-2">
                  Solicitar estudio gratuito <ArrowRight className="w-5 h-5" />
                </Button>
                <a href="tel:+34624810190" className="text-white font-bold text-lg hover:text-[#2EBFA5] transition-colors">
                  624 810 190
                </a>
              </div>
            </div>

            {/* ── TAMBIÉN TE PUEDE INTERESAR ── */}
            <div className="mt-10 border-t border-gray-100 pt-8">
              <p className="text-sm font-semibold text-[#1A3C40] mb-4">También te puede interesar</p>
              <div className="grid sm:grid-cols-3 gap-3">
                <Link to="/simulador" className="flex items-center gap-3 bg-[#E9ECEF] rounded-xl px-4 py-3 hover:bg-[#2EBFA5]/10 transition-colors group">
                  <ArrowRight className="w-4 h-4 text-[#2EBFA5] flex-shrink-0" />
                  <span className="text-sm font-medium text-[#1A3C40] group-hover:text-[#2EBFA5] transition-colors">Simulador de hipoteca</span>
                </Link>
                <Link to="/subrogacion-hipotecaria" className="flex items-center gap-3 bg-[#E9ECEF] rounded-xl px-4 py-3 hover:bg-[#2EBFA5]/10 transition-colors group">
                  <ArrowRight className="w-4 h-4 text-[#2EBFA5] flex-shrink-0" />
                  <span className="text-sm font-medium text-[#1A3C40] group-hover:text-[#2EBFA5] transition-colors">Subrogación hipotecaria</span>
                </Link>
                <Link to="/hipoteca-100" className="flex items-center gap-3 bg-[#E9ECEF] rounded-xl px-4 py-3 hover:bg-[#2EBFA5]/10 transition-colors group">
                  <ArrowRight className="w-4 h-4 text-[#2EBFA5] flex-shrink-0" />
                  <span className="text-sm font-medium text-[#1A3C40] group-hover:text-[#2EBFA5] transition-colors">Hipoteca al 100%</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default HipotecaFijaVariableMixtaPage;
