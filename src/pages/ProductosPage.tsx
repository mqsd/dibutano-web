import {
  ArrowLeft,
  Package,
  Flame,
  Handshake,
  Wrench,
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
import DibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';

export function ProductosPage() {
  return (
    <div className='min-h-screen bg-white'>
      <Navigation />

      {/* Header Summary */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col lg:flex-row items-center justify-between gap-8'>
            <div className='text-center lg:text-left'>
              <div className='flex items-center justify-center lg:justify-start gap-4 mb-6'>
                <Package className='h-8 w-8 md:h-10 md:w-10' />
                <h1 className='text-3xl md:text-4xl lg:text-5xl'>Productos</h1>
              </div>
              <p className='text-xl opacity-90 max-w-2xl'>
                Suministro y distribución de productos energéticos de máxima
                calidad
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
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group'>
              <CardHeader className='pb-5'>
                <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300'>
                  <Flame className='h-8 w-8 text-white' />
                </div>
                <CardTitle className='text-lg'>Gas GLP/GN</CardTitle>
              </CardHeader>
              <CardContent>
                <h5 className='pb-1'>Instalaciones y depósitos de gas</h5>
                <p className='text-sm text-gray-600'>
                  Depósitos fijos y móviles, vaporizadores y autogas en skid
                  para todo tipo de clientes.
                </p>
              </CardContent>
            </Card>

            <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group'>
              <CardHeader className='pb-5'>
                <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300'>
                  <Handshake className='h-8 w-8 text-white' />
                </div>
                <CardTitle className='text-lg'>
                  Contratos y Suministros
                </CardTitle>
              </CardHeader>
              <CardContent>
                <h5 className='pb-1'>Energía a tu medida</h5>
                <p className='text-sm text-gray-600'>
                  Suministro de GLP, Gas Natural y Electricidad con gestión y
                  tramitación integral.
                </p>
              </CardContent>
            </Card>

            <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group'>
              <CardHeader className='pb-5'>
                <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300'>
                  <Wrench className='h-8 w-8 text-white' />
                </div>
                <CardTitle className='text-lg'>Mantenimientos</CardTitle>
              </CardHeader>
              <CardContent>
                <h5 className='pb-1'>Seguridad y continuidad garantizadas</h5>
                <p className='text-sm text-gray-600'>
                  Servicios de mantenimiento en gas, electricidad y calderas con
                  soporte técnico especializado.
                </p>
              </CardContent>
            </Card>

            <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group'>
              <CardHeader className='pb-5'>
                <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300'>
                  <Sun className='h-8 w-8 text-white' />
                </div>
                <CardTitle className='text-lg'>Energías Renovables</CardTitle>
              </CardHeader>
              <CardContent>
                <h5 className='pb-1'>Energía limpia y sostenible</h5>
                <p className='text-sm text-gray-600'>
                  Sistemas solares para hogares, empresas e instalaciones
                  industriales.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
