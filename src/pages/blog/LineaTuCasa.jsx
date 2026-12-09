import React from 'react';
import { Helmet } from 'react-helmet';
import { Clock, Tag, ArrowRight, ArrowLeft, Phone, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const TITLE = 'Línea TU CASA: préstamo de hasta 50.000 € para tu entrada';
const DESCRIPTION = 'La línea TU CASA, gestionada por el ICO, financia hasta 50.000 € de la entrada de tu primera vivienda. Qué falta por definir y cómo encaja con la hipoteca.';
const URL = 'https://avanzahipotecas.es/blog/linea-tu-casa-prestamo-50000-euros';

const LineaTuCasa = () => {
  const navigate = useNavigate();

  const scrollToContact = () => {
    navigate('/');
    setTimeout(() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const schemaArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: '2026-12-09',
    author: { '@type': 'Organization', name: 'Avanza Hipotecas' },
    publisher: {
      '@type': 'Organization',
      name: 'Avanza Hipotecas',
      url: 'https://avanzahipotecas.es',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': URL,
    },
  };

  const linkClass = 'text-[#2EBFA5] font-medium hover:underline';

  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content="https://avanzahipotecas.es/og-image.jpg" />
        <meta property="og:type" content="article" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={URL} />
        <script type="application/ld+json">{JSON.stringify(schemaArticle)}</script>
      </Helmet>

      {/* ── HERO ── */}
      <section className="pt-24 bg-white">
        <div className="relative h-72 md:h-96 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=75&fm=webp"
            alt="Entrega de llaves de una primera vivienda"
            className="w-full h-full object-cover"
            width="1200"
            height="400"
            fetchpriority="high"
          />
          <div className="absolute inset-0 bg-[#1A3C40]/70" />
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-10">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Tag className="w-3 h-3" /> Guías
                </span>
                <span className="text-white/70 text-sm flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 6 min de lectura
                </span>
                <span className="text-white/70 text-sm">9 diciembre 2026</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl">
                Línea TU CASA: el préstamo público de hasta 50.000 € para la entrada de tu primera vivienda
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

              {/* AVISO */}
              <div className="not-prose flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-5 py-4">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-900 leading-snug">
                  <strong>Información a fecha de diciembre de 2026, pendiente de desarrollo normativo.</strong>
                </p>
              </div>

              {/* INTRO */}
              <p className="text-xl text-gray-600 font-medium leading-relaxed">
                Reunir el ahorro necesario para la entrada es, para muchos compradores de su primera vivienda, el principal obstáculo para acceder a una hipoteca. La línea TU CASA se plantea para atender precisamente esa dificultad: un préstamo público destinado a financiar la entrada, de hasta 50.000 €. Explicamos qué es, qué cubre y qué aspectos siguen pendientes de definirse.
              </p>

              {/* QUÉ ES */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Qué es la línea TU CASA y qué no es</h2>
              <p>
                La línea TU CASA es un préstamo público gestionado por el Instituto de Crédito Oficial (ICO). Es complementario a la hipoteca: no la sustituye, sino que se destina a cubrir la parte de la compra que el comprador debería aportar de su propio ahorro. Se configura al 0% de interés y sin comisiones.
              </p>
              <p>
                Conviene precisar un aspecto de forma explícita: <strong>no es una ayuda a fondo perdido</strong>. Se trata de un préstamo y, por tanto, el importe recibido hay que devolverlo. Lo que ofrece es una financiación de la entrada en condiciones muy favorables, no una subvención.
              </p>

              {/* CUÁNTO SE PUEDE FINANCIAR */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Cuánto se puede financiar</h2>
              <p>
                La línea cubre el menor de dos importes: el 20% del valor de la vivienda o 50.000 €. Es decir, el 20% actúa como referencia hasta que el valor de la vivienda alcanza los 250.000 €; a partir de ese precio, el límite es siempre de 50.000 €.
              </p>

              <div className="not-prose bg-white border border-gray-200 rounded-2xl overflow-hidden my-4">
                <div className="bg-[#1A3C40] text-white px-6 py-3">
                  <p className="font-bold text-sm">Importe financiable con la línea TU CASA según el valor de la vivienda</p>
                </div>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-left text-[#1A3C40]">
                      <th className="px-5 py-3 font-semibold">Valor de la vivienda</th>
                      <th className="px-5 py-3 font-semibold">20% del valor</th>
                      <th className="px-5 py-3 font-semibold">Importe financiable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { valor: '150.000 €', veinte: '30.000 €', importe: '30.000 €' },
                      { valor: '200.000 €', veinte: '40.000 €', importe: '40.000 €' },
                      { valor: '250.000 € o más', veinte: '50.000 € o más', importe: '50.000 € (límite máximo)' },
                    ].map((row, i) => (
                      <tr key={i}>
                        <td className="px-5 py-3 font-medium text-[#1A3C40]">{row.valor}</td>
                        <td className="px-5 py-3 text-gray-600">{row.veinte}</td>
                        <td className="px-5 py-3 text-gray-600 font-semibold">{row.importe}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                Este importe resulta especialmente relevante frente a otras fórmulas de acceso a la vivienda con poco ahorro previo, como la <Link to="/hipoteca-100" className={linkClass}>hipoteca al 100% sin entrada</Link>.
              </p>

              {/* REQUISITOS */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Requisitos conocidos y pendientes de definir</h2>
              <p>
                A fecha de redacción de este artículo, los requisitos que se conocen son los siguientes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>La vivienda debe ser la <strong>primera vivienda</strong> del solicitante.</li>
                <li>Debe destinarse a <strong>vivienda habitual</strong>.</li>
                <li>La compra debe realizarse <strong>con hipoteca</strong>.</li>
              </ul>
              <p>
                El Real Decreto-ley 29/2026 fue convalidado por la Diputación Permanente del Congreso el 12 de noviembre de 2026, pero falta el acuerdo del Consejo de Ministros que fije los requisitos de acceso y el procedimiento de solicitud. Hasta que se apruebe, estos aspectos siguen por concretar y el programa depende de ese desarrollo normativo, de modo que <strong>por el momento no es posible solicitar el préstamo</strong>. Cualquier condición adicional que no figure en este apartado debe considerarse pendiente de confirmación.
              </p>
              <p>
                Si ya tienes una compra en perspectiva, la recomendación es no condicionar la decisión a esta línea hasta que existan criterios definitivos, y revisar tu situación con las alternativas vigentes, como la <Link to="/hipoteca-joven" className={linkClass}>hipoteca joven</Link>.
              </p>

              {/* CONTRAPARTIDA */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">La contrapartida: limitación del precio de venta</h2>
              <p>
                La financiación de la entrada tiene una contrapartida que conviene valorar antes de plantear la compra: la vivienda adquirida con este préstamo queda con el <strong>precio de venta limitado de forma permanente</strong>.
              </p>
              <p>
                En la práctica, esto significa que el propietario no podrá vender el inmueble al precio que fije el mercado en el momento de la venta, sino dentro del límite que se establezca. Se trata de un factor que afecta a la revalorización potencial de la vivienda y que debe ponderarse frente al beneficio de acceder a la entrada sin intereses.
              </p>

              {/* ENCAJE CON LA HIPOTECA */}
              <h2 className="text-2xl font-bold text-[#1A3C40] pt-4">Cómo encaja con la hipoteca</h2>
              <p>
                La línea TU CASA <strong>resuelve la entrada, no la concesión de la hipoteca</strong>. Sigue siendo necesaria una hipoteca con una entidad financiera, y esta analizará igualmente los ingresos, la estabilidad laboral, el nivel de endeudamiento y el historial crediticio del solicitante, con arreglo a sus criterios de riesgo y a la normativa supervisada por el Banco de España.
              </p>
              <p>
                Por ello, disponer de la entrada a través de este préstamo no garantiza la aprobación de la hipoteca. Lo razonable es conocer con antelación el importe que tu perfil permite financiar. Puedes obtener una primera orientación con nuestro <Link to="/simulador" className={linkClass}>simulador de hipoteca</Link> y, después, solicitar un estudio sin coste para contrastar tu caso con distintas entidades.
              </p>
              <p>
                Del mismo modo, la evolución de los tipos de interés, que depende de la política monetaria del Banco Central Europeo (BCE), seguirá determinando el coste de la parte hipotecaria de la operación, que es la de mayor importe.
              </p>
            </div>

            {/* ── CTA FINAL ── */}
            <div className="mt-14 bg-[#1A3C40] text-white rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-3">¿Quieres saber qué hipoteca puedes conseguir?</h3>
              <p className="text-gray-300 mb-6">
                Analizamos tu situación sin coste ni compromiso y te indicamos qué entidades encajan mejor con tu perfil, con o sin la línea TU CASA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button onClick={scrollToContact} className="bg-[#2EBFA5] hover:bg-[#25a28b] text-white font-semibold px-8 py-3 text-lg flex items-center gap-2">
                  Solicita tu estudio sin coste <ArrowRight className="w-5 h-5" />
                </Button>
                <a href="https://wa.me/34624810190" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#2EBFA5] font-semibold hover:text-white transition-colors text-lg">
                  <Phone className="w-5 h-5" /> WhatsApp 624 810 190
                </a>
              </div>
              <p className="text-gray-400 text-sm mt-5">
                contacto@avanzahipotecas.es
              </p>
            </div>

            {/* ── TAMBIÉN TE PUEDE INTERESAR ── */}
            <div className="mt-8 border-t border-gray-100 pt-8">
              <p className="text-sm font-semibold text-[#1A3C40] mb-4">También te puede interesar</p>
              <div className="grid sm:grid-cols-3 gap-3">
                <Link to="/blog/broker-hipotecario-vs-banco" className="flex items-center gap-3 bg-[#E9ECEF] rounded-xl px-4 py-3 hover:bg-[#2EBFA5]/10 transition-colors group">
                  <ArrowRight className="w-4 h-4 text-[#2EBFA5] flex-shrink-0" />
                  <span className="text-sm font-medium text-[#1A3C40] group-hover:text-[#2EBFA5] transition-colors">Bróker hipotecario o banco</span>
                </Link>
                <Link to="/blog/hipoteca-al-100-como-conseguirla-2026" className="flex items-center gap-3 bg-[#E9ECEF] rounded-xl px-4 py-3 hover:bg-[#2EBFA5]/10 transition-colors group">
                  <ArrowRight className="w-4 h-4 text-[#2EBFA5] flex-shrink-0" />
                  <span className="text-sm font-medium text-[#1A3C40] group-hover:text-[#2EBFA5] transition-colors">Hipoteca al 100%: cómo conseguirla</span>
                </Link>
                <Link to="/blog/hipoteca-fija-variable-mixta-2026" className="flex items-center gap-3 bg-[#E9ECEF] rounded-xl px-4 py-3 hover:bg-[#2EBFA5]/10 transition-colors group">
                  <ArrowRight className="w-4 h-4 text-[#2EBFA5] flex-shrink-0" />
                  <span className="text-sm font-medium text-[#1A3C40] group-hover:text-[#2EBFA5] transition-colors">Hipoteca fija, variable o mixta en 2026</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default LineaTuCasa;
