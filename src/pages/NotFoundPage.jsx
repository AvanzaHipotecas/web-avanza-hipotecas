import React from 'react';
import { Helmet } from 'react-helmet';
import { ArrowRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

const LINKS = [
  { to: '/hipoteca-joven', label: 'Hipoteca joven' },
  { to: '/hipoteca-100', label: 'Hipoteca al 100%' },
  { to: '/hipoteca-100-gastos', label: 'Hipoteca 100% + gastos' },
  { to: '/hipoteca-funcionarios', label: 'Hipoteca para funcionarios' },
  { to: '/hipoteca-no-residentes', label: 'Hipoteca para no residentes' },
  { to: '/hipoteca-reforma', label: 'Hipoteca + reforma' },
  { to: '/subrogacion-hipotecaria', label: 'Subrogación hipotecaria' },
  { to: '/simulador', label: 'Simulador de hipoteca' },
];

const NotFoundPage = () => (
  <>
    <Helmet>
      <title>Página no encontrada | Avanza Hipotecas</title>
      <meta name="description" content="La página que buscas no existe o ha cambiado de dirección. Vuelve a la portada o consulta nuestras hipotecas." />
      <meta name="robots" content="noindex, follow" />
    </Helmet>

    <section className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#2EBFA5] font-semibold mb-3">Error 404</p>
          <h1 className="text-3xl md:text-5xl font-bold text-[#1A3C40] leading-tight mb-4">
            Página no encontrada
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            La dirección que has introducido no existe o ha cambiado. Puedes volver a la portada o consultar alguna de nuestras hipotecas.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#2EBFA5] hover:bg-[#25a28b] text-white font-semibold px-8 py-3 rounded-lg text-lg transition-colors"
          >
            <Home className="w-5 h-5" /> Volver a la portada
          </Link>

          <div className="mt-14 text-left">
            <p className="text-sm font-semibold text-[#1A3C40] mb-4">Hipotecas y herramientas</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="flex items-center gap-3 bg-[#E9ECEF] rounded-xl px-4 py-3 hover:bg-[#2EBFA5]/10 transition-colors group"
                >
                  <ArrowRight className="w-4 h-4 text-[#2EBFA5] flex-shrink-0" />
                  <span className="text-sm font-medium text-[#1A3C40] group-hover:text-[#2EBFA5] transition-colors">{l.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default NotFoundPage;
