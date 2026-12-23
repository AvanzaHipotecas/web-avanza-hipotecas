import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Building2, RefreshCw, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

// Mismo destino que el formulario de contacto (Contact.jsx)
const WEBHOOK_URL = 'https://n8n.srv993017.hstgr.cloud/webhook/093ba8d6-0bed-4cb3-ac20-a4c7f3952963';

const operationOptions = [
  { value: 'Mi primera casa', icon: Home },
  { value: 'Segunda vivienda', icon: Building2 },
  { value: 'Mejorar mi hipoteca', icon: RefreshCw },
  { value: 'Comprar y reformar', icon: Hammer },
];

const emptyForm = {
  operationType: '',
  propertyValue: '',
  savings: '',
  name: '',
  phone: '',
  email: '',
  privacy: false,
  marketing: false,
};

const fieldClass = 'h-11 rounded-xl text-sm border-[#10333A]/20 focus-visible:ring-[#1F9C87]';
const labelClass = 'text-xs font-semibold text-[#10333A] mb-1 block';

const buildMessage = (d) => {
  const fecha = new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid', dateStyle: 'short', timeStyle: 'short' });
  return [
    'Tipo de operación: ' + (d.operationType || 'No especificado'),
    'Precio de la vivienda: ' + (d.propertyValue ? d.propertyValue + ' €' : 'No especificado'),
    'Ahorros: ' + (d.savings ? d.savings + ' €' : 'No especificado'),
    'Casilla de comunicaciones comerciales: ' + (d.marketing ? 'Sí' : 'No') + ' (' + fecha + ')',
  ].join(' | ');
};

const Hero = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const scrollToForm = () => {
    document.getElementById('hero-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.privacy) {
      toast({
        title: 'Error',
        description: 'Debes aceptar la política de privacidad para continuar.',
        variant: 'destructive',
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Mismas claves que el formulario de contacto + operationType y savings
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          propertyValue: formData.propertyValue,
          mortgageType: '',
          currentSituation: '',
          message: buildMessage(formData),
          privacy: formData.privacy,
          marketing: formData.marketing,
          operationType: formData.operationType,
          savings: formData.savings,
        }),
      });
      if (!response.ok) throw new Error('Respuesta no exitosa');
      toast({
        title: '¡Consulta enviada con éxito!',
        description: 'Hemos recibido tus datos. Un experto te contactará en breve.',
      });
      setFormData(emptyForm);
    } catch (error) {
      console.error('Error al enviar el formulario de portada:', error);
      toast({
        title: 'Error al enviar',
        description: 'Hubo un problema al procesar tu consulta. Por favor, inténtalo de nuevo o contacta directamente con nosotros.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="inicio" className="relative bg-white pt-24 max-md:pt-[68px] pb-12 md:pb-16 lg:pt-[108px] lg:pb-10">
      <div className="container mx-auto px-4 lg:px-8 xl:px-12 relative z-10">
        <div style={{ '--hh': 'clamp(800px, calc(98vw - 509px), 1108px)', '--tw': 'calc(0.55 * (min(100vw, 1800px) - 96px) - 0.3295 * var(--hh) - 80px)' }} className="relative isolate overflow-hidden rounded-[32px] bg-[#10333A] shadow-xl flex flex-col xl:grid xl:grid-cols-[38%_minmax(0,1fr)_clamp(360px,27%,440px)] xl:items-center xl:gap-0 xl:min-h-[800px] xl:px-12 xl:py-10 2xl:px-16 2xl:py-12">
          {/* Foto: en móvil/tablet va entre el texto y el formulario; en ordenador es el fondo de todo el bloque */}
          <div className="order-2 max-md:order-1 relative xl:order-none xl:absolute xl:inset-0 xl:-z-10">
            <img
              src="/portada-pareja.jpg"
              alt="Pareja sonriente con las llaves de su nueva vivienda"
              className="block w-full h-auto max-md:h-[270px] max-md:object-cover max-md:object-[55%_50%] xl:absolute xl:bottom-0 xl:left-[55%] xl:-translate-x-[55%] xl:w-auto xl:max-w-none xl:h-[var(--hh)]"
              width="2197"
              height="1167"
              fetchpriority="high"
            />
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#10333A] to-transparent max-md:hidden xl:hidden" />
          </div>

          {/* Texto */}
          <div className="order-1 max-md:order-2 max-md:relative max-md:z-10 max-md:mx-4 max-md:-mt-11 max-md:mb-3 max-md:p-5 max-md:rounded-3xl max-md:bg-white max-md:shadow-xl px-6 pt-10 pb-4 md:px-12 md:pt-12 text-center xl:text-left xl:p-0 xl:pr-6 xl:col-start-1 xl:max-w-[var(--tw)]">
            <motion.div className="max-md:hidden" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block rounded-full bg-[#35E0C0] text-[#10333A] text-xs sm:text-sm font-bold px-4 py-1.5 mb-5">
                Un experto a tu lado · Desde el primer día
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl xl:text-[length:min(3.75rem,calc((var(--tw)_-_24px)/7.9))] [text-wrap:balance] font-display font-bold leading-tight mb-5 text-white max-md:text-[28px] max-md:text-[#10333A] max-md:mb-4"
            >
              Encontramos y&nbsp;negociamos<span className="block text-[#35E0C0] max-md:text-[#1F9C87]">la mejor hipoteca para ti</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl xl:text-base 2xl:text-xl mb-5 text-[#D5E7E4] max-w-3xl mx-auto xl:mx-0 max-md:hidden"
            >
              Negociamos con más de 20 bancos para conseguirte la mejor hipoteca. Sin complicaciones, sin perder tiempo y con un experto a tu lado desde el primer día.
            </motion.p>
            <div className="md:hidden mb-4">
              <Button type="button" onClick={scrollToForm} className="w-full h-auto rounded-full bg-[#10333A] hover:bg-[#1a4a53] text-white font-bold text-lg py-4">
                Quiero mi estudio gratuito
              </Button>
              <p className="mt-3 text-sm text-[#4F6B70]">Sin compromiso · Respondemos en menos de 24 horas</p>
            </div>
            <Link
              to="/simulador"
              className="inline-block text-[#35E0C0] max-md:text-[#1F9C87] underline underline-offset-4 decoration-[#35E0C0]/50 hover:decoration-[#35E0C0] font-medium text-base"
            >
              Simular mi hipoteca
            </Link>
          </div>

          {/* Formulario */}
          <div id="hero-form" className="order-3 max-md:scroll-mt-16 p-4 pt-2 md:px-12 md:pb-12 xl:p-0 xl:col-start-3">
            <form
              onSubmit={handleSubmit}
              className="mx-auto w-full max-w-xl xl:max-w-none rounded-[28px] bg-white p-5 sm:p-6 shadow-2xl space-y-4"
            >
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#10333A] leading-tight">Pide tu estudio gratuito</h2>
                <p className="text-sm text-[#4F6B70] mt-1">Sin compromiso · Respondemos en menos de 24 horas</p>
              </div>

              <fieldset>
                <legend className="sr-only">Tipo de operación</legend>
                <div className="grid grid-cols-2 gap-2">
                  {operationOptions.map(({ value, icon: Icon }) => (
                    <label key={value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="operationType"
                        value={value}
                        checked={formData.operationType === value}
                        onChange={handleChange}
                        className="peer sr-only"
                      />
                      <span className="flex h-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-[#10333A]/15 px-2 py-3 text-center text-xs sm:text-[13px] font-semibold leading-tight text-[#10333A] transition-colors hover:border-[#1F9C87] peer-checked:border-[#10333A] peer-checked:bg-[#10333A] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#1F9C87] peer-focus-visible:ring-offset-2">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                        {value}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="hero-propertyValue" className={labelClass}>Precio vivienda</Label>
                  <Input id="hero-propertyValue" name="propertyValue" type="number" inputMode="numeric" min="0" value={formData.propertyValue} onChange={handleChange} className={fieldClass} placeholder="300000" />
                </div>
                <div>
                  <Label htmlFor="hero-savings" className={labelClass}>Ahorros</Label>
                  <Input id="hero-savings" name="savings" type="number" inputMode="numeric" min="0" value={formData.savings} onChange={handleChange} className={fieldClass} placeholder="40000" />
                </div>
              </div>

              <div>
                <Label htmlFor="hero-name" className={labelClass}>Nombre</Label>
                <Input id="hero-name" name="name" type="text" required autoComplete="name" value={formData.name} onChange={handleChange} className={fieldClass} placeholder="Tu nombre" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="hero-phone" className={labelClass}>Teléfono</Label>
                  <Input id="hero-phone" name="phone" type="tel" required autoComplete="tel" value={formData.phone} onChange={handleChange} className={fieldClass} placeholder="600 123 456" />
                </div>
                <div>
                  <Label htmlFor="hero-email" className={labelClass}>Email</Label>
                  <Input id="hero-email" name="email" type="email" required autoComplete="email" pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}" title="Introduce un email válido, por ejemplo nombre@dominio.com" value={formData.email} onChange={handleChange} className={fieldClass} placeholder="tu@email.com" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <input id="hero-privacy" name="privacy" type="checkbox" required checked={formData.privacy} onChange={handleChange} className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#10333A]" />
                  <Label htmlFor="hero-privacy" className="text-xs font-normal leading-snug text-[#4F6B70] cursor-pointer">
                    He leído y acepto la{' '}
                    <a href="/politica-privacidad" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#10333A] underline">política de privacidad</a>
                    <span className="text-red-600"> *</span>
                  </Label>
                </div>
                <div className="flex items-start gap-2.5">
                  <input id="hero-marketing" name="marketing" type="checkbox" checked={formData.marketing} onChange={handleChange} className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#10333A]" />
                  <Label htmlFor="hero-marketing" className="text-xs font-normal leading-snug text-[#4F6B70] cursor-pointer">
                    Quiero recibir de Avanza Consulting Hipotecario SL información sobre hipotecas, consejos y comunicaciones
                  </Label>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-auto rounded-full bg-[#10333A] hover:bg-[#1a4a53] text-white font-bold text-base py-3.5"
              >
                {isSubmitting ? 'Enviando...' : 'Quiero mi estudio gratuito'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
