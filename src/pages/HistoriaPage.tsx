import { useState } from 'react';
import { ArrowLeft, History, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Navigation } from '../components/Navigation';
import { Timeline } from '../components/Timeline';
import { Footer } from '../components/Footer';
import DibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';
import { Link } from 'react-router-dom';

export function HistoriaPage() {
  const [isTimelineExpanded, setIsTimelineExpanded] = useState(false);

  return (
    <div className='min-h-screen bg-white'>
      <Navigation />

      {/* Header Summary */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col lg:flex-row items-center justify-between gap-8'>
            <div className='text-center lg:text-left'>
              <div className='flex items-center justify-center lg:justify-start gap-4 mb-6'>
                <History className='h-8 w-8 md:h-10 md:w-10' />
                <h1 className='text-3xl md:text-4xl lg:text-5xl'>
                  Nuestra Historia
                </h1>
              </div>
              <p className='text-xl opacity-90 max-w-2xl'>
                Conoce nuestra historia, visión y el equipo que hace posible
                nuestro crecimiento continuo
              </p>
            </div>
            <Link to='/'>
              <Button
                variant='outline'
                className='bg-white text-dibutano-navy hover:bg-gray-100 text-base px-8 py-4 h-auto shadow-lg'
              >
                <ArrowLeft className='mr-2 h-5 w-5' />
                Volver al Inicio
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className='py-16 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <Timeline
            isExpanded={isTimelineExpanded}
            onToggle={() => setIsTimelineExpanded(!isTimelineExpanded)}
          />
        </div>
      </section>

      {/* Evolution Section */}
      <section className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-8 text-gray-900'>
              Nuestra evolución
            </h2>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={DibutanoLogo}
                alt='Dibutano Logo'
                className='h-10 md:h-12 w-auto'
              />
            </div>
          </div>
          <div className='max-w-5xl mx-auto space-y-8'>
            <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                <span className='text-dibutano-navy'>Dibutano, S.L.</span> fue{' '}
                <strong>fundada en 2005</strong> y sus primeras actividades han
                estado ligadas a <strong>Repsol Butano SA</strong>, como
                <strong>
                  {' '}
                  instaladora-colaboradora de receptoras de gas{' '}
                </strong>{' '}
                y como <strong>empresa distribuidora</strong>, con ventas &gt; 5
                millones de botellas de butano y la atención del servicio
                oficial con mas de <strong>300.000 clientes</strong> en
                Santander y su entorno.
              </p>
            </div>
            <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2007</strong> mejora estatus colaboración para ser{' '}
                <strong>Servicio Repsol Gas</strong> de la zona oriental de
                Cantabria con obligación de atender a
                <strong>18.000 clientes</strong> de propano canalizado y{' '}
                <strong>700 clientes</strong> de depósitos de gas a granel.
              </p>
            </div>
            <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2016</strong> creamos un{' '}
                <strong> producto propio dirigido a viviendas</strong> para
                mantenimiento de instalación receptora y caldera incluyendo
                emergencias, consiguiendo incrementar nuestra cartera de
                clientes hasta los <strong>2.000 actuales</strong>.
              </p>
            </div>
            <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2018</strong> <strong>Nortegas</strong> compra las
                instalaciones de suministro de gas a Repsol y{' '}
                <strong>confía en nuestra empresa</strong> para llevar los
                mantenimientos, reparaciones y emergencias de las instalaciones
                y depósitos de gas propano.
              </p>
            </div>
            <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2022</strong>, Dibutano se hace cargo con el{' '}
                <strong>
                  mantenimiento de todas las calderas e instalaciones receptoras
                  de gas natural{' '}
                </strong>
                de Repsol, incluyendo la atención de emergencias, de unos{' '}
                <strong>11.000 clientes</strong> en toda Cantabria.
              </p>
            </div>
            <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2024</strong>{' '}
                <strong>Repsol encarga los mantenimientos</strong>, reparaciones
                y emergencias de todas las instalaciones de depósitos en
                Cantabria, <strong>duplicando las instalaciones</strong>{' '}
                confiadas hasta ese momento en nuestra empresa.
              </p>
            </div>
            <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                <strong>Adicionalmente</strong>, en todo este camino bien
                directamente o bien con sus socios y/o colaboradores, se han
                ejecutado <strong>mas de 1000 depósitos</strong> y
                <strong>
                  mas de 5000 instalaciones receptoras con calderas de gas
                </strong>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
