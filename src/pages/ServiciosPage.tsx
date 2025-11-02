import {
  ArrowLeft,
  Settings,
  ShieldCheck,
  Package,
  Clock,
  Wrench,
  Flame,
  Sun,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

export function ServiciosPage() {
  return (
    <div className='min-h-screen bg-white'>
      <Navigation />

      {/* Header Summary */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col lg:flex-row items-center justify-between gap-8'>
            <div className='text-center lg:text-left'>
              <div className='flex items-center justify-center lg:justify-start gap-4 mb-6'>
                <Settings className='h-8 w-8 md:h-10 md:w-10' />
                <h1 className='text-3xl md:text-4xl lg:text-5xl'>Servicios</h1>
              </div>
              <p className='text-xl opacity-90 max-w-2xl'>
                Servicios integrales de instalación, mantenimiento y reparación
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
      <main className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
              <CardHeader>
                <CardTitle className='text-lg flex items-center gap-3'>
                  <ShieldCheck className='h-6 w-6 text-dibutano-orange' />
                  Mantenimiento preventivo
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div className='space-y-2'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Pruebas de presión, inspecciones y revisiones
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Inertizados y desgasificados de instalaciones
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Control en depósitos GLP y vaporizadores
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
              <CardHeader>
                <CardTitle className='text-lg flex items-center gap-3'>
                  <Package className='h-6 w-6 text-dibutano-orange' />
                  Gestión de pedidos de gas
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div className='space-y-2'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Programación y control de suministros
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Llenado de depósitos fijos y móviles
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>Seguimiento de inventarios</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
              <CardHeader>
                <CardTitle className='text-lg flex items-center gap-3'>
                  <Clock className='h-6 w-6 text-dibutano-orange' />
                  Atención 24/7
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div className='space-y-2'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Averías, urgencias y emergencias
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Servicio continuo y respuesta inmediata
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Asistencia técnica especializada
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
              <CardHeader>
                <CardTitle className='text-lg flex items-center gap-3'>
                  <Wrench className='h-6 w-6 text-dibutano-orange' />
                  Mantenimiento correctivo
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div className='space-y-2'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Reparación de instalaciones de gas
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Intervención en sistemas eléctricos
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Ajustes y sustitución de componentes
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
              <CardHeader>
                <CardTitle className='text-lg flex items-center gap-3'>
                  <Flame className='h-6 w-6 text-dibutano-orange' />
                  Reparación de calderas
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div className='space-y-2'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>Servicio multimarca</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Diagnóstico y sustitución de piezas
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Garantía en reparaciones realizadas
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
              <CardHeader>
                <CardTitle className='text-lg flex items-center gap-3'>
                  <Sun className='h-6 w-6 text-dibutano-orange' />
                  Instalaciones eléctricas y fotovoltaicas
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div className='space-y-2'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Revisiones periódicas de seguridad
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Mantenimiento preventivo especializado
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-sm'>
                      Optimización de rendimiento energético
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
