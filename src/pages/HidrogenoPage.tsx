import { ArrowLeft, Zap, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import hidrogenoInfoImage from 'figma:asset/b65a10a045aa2195f900140264ddf5bc28806b9a.png';

export function HidrogenoPage() {
  return (
    <div className='min-h-screen bg-white'>
      <Navigation />

      {/* Header Summary */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col lg:flex-row items-center justify-between gap-8'>
            <div className='text-center lg:text-left'>
              <div className='flex items-center justify-center lg:justify-start gap-4 mb-6'>
                <Zap className='h-8 w-8 md:h-10 md:w-10' />
                <h1 className='text-3xl md:text-4xl lg:text-5xl'>
                  Hidrógeno Verde
                </h1>
              </div>
              <p className='text-xl opacity-90 max-w-2xl'>
                Pioneros en la transición hacia el hidrógeno como energía del
                futuro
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

      {/* Content */}
      <main className='py-16 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-0'>
              <div className='relative'>
                <img
                  src={hidrogenoInfoImage}
                  alt='Tecnología Hidrógeno Verde Dibutano'
                  className='w-full h-full object-cover'
                />
                <div className='absolute inset-0 bg-gradient-to-r from-blue-500/20 to-green-500/20'></div>
              </div>
              <div className='p-8'>
                <CardHeader className='p-0 mb-6'>
                  <CardTitle className='text-2xl flex items-center gap-3 text-gray-900'>
                    <Zap className='h-8 w-8 text-green-500' />
                    El Futuro del Hidrógeno
                  </CardTitle>
                  <CardDescription className='text-base mt-2'>
                    Desarrollando soluciones innovadoras para la producción,
                    almacenamiento y distribución de hidrógeno verde
                  </CardDescription>
                </CardHeader>
                <CardContent className='p-0 space-y-6'>
                  <div className='space-y-3'>
                    <div className='flex items-center gap-3'>
                      <div className='w-3 h-3 bg-green-500 rounded-full'></div>
                      <span className='text-sm'>
                        Producción mediante electrólisis renovable
                      </span>
                    </div>
                    <div className='flex items-center gap-3'>
                      <div className='w-3 h-3 bg-blue-500 rounded-full'></div>
                      <span className='text-sm'>
                        Sistemas de almacenamiento avanzados
                      </span>
                    </div>
                    <div className='flex items-center gap-3'>
                      <div className='w-3 h-3 bg-purple-500 rounded-full'></div>
                      <span className='text-sm'>
                        Distribución y suministro especializado
                      </span>
                    </div>
                    <div className='flex items-center gap-3'>
                      <div className='w-3 h-3 bg-orange-500 rounded-full'></div>
                      <span className='text-sm'>
                        Aplicaciones industriales y domésticas
                      </span>
                    </div>
                  </div>

                  <div className='bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg'>
                    <h4 className='text-base text-gray-900 mb-2'>
                      Compromiso 2030
                    </h4>
                    <p className='text-sm text-gray-700'>
                      Formar parte activa de la transición energética europea
                      hacia el hidrógeno verde como vector energético principal
                      para la descarbonización industrial.
                    </p>
                  </div>

                  <div className='flex gap-4'>
                    <Link to='/portfolio'>
                      <Button
                        size='sm'
                        className='bg-green-500 text-white hover:bg-green-600'
                      >
                        Ver Proyectos H2
                        <ExternalLink className='ml-2 h-4 w-4' />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
