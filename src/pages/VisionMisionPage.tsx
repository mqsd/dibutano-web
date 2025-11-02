import { ArrowLeft, Eye, Target } from 'lucide-react';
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
import DibutanoWorkspace from 'figma:asset/b691e89895c9eb156b8749cace840aa7ca6c8d31.png';

export function VisionMisionPage() {
  return (
    <div className='min-h-screen bg-white'>
      <Navigation />

      {/* Header Summary */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col lg:flex-row items-center justify-between gap-8'>
            <div className='text-center lg:text-left'>
              <div className='flex items-center justify-center lg:justify-start gap-4 mb-6'>
                <Eye className='h-8 w-8 md:h-10 md:w-10' />
                <h1 className='text-3xl md:text-4xl lg:text-5xl'>
                  Visión y Misión
                </h1>
              </div>
              <p className='text-xl opacity-90 max-w-2xl'>
                Nuestros valores y compromiso con la excelencia y la innovación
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
          {/* Split Layout - Image Left, Content Right */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
            {/* Left Side - Office Workspace Image */}
            <div className='relative'>
              <div className='relative group'>
                {/* Background decoration */}
                <div className='absolute -inset-4 bg-dibutano-gradient rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300'></div>

                {/* Main image container */}
                <div className='relative bg-white p-2 rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:-translate-y-2'>
                  <img
                    src={DibutanoWorkspace}
                    alt='Dibutano Workspace'
                    className='w-full h-auto rounded-xl object-cover'
                  />

                  {/* Overlay with subtle branding */}
                  <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg'>
                    <div className='flex items-center gap-2'>
                      <img
                        src={DibutanoLogo}
                        alt='Dibutano Logo'
                        className='h-6 w-auto'
                      />
                      <span className='text-sm text-gray-600'>
                        Espacio de trabajo
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className='absolute -top-6 -right-6 bg-white rounded-full p-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:rotate-12'>
                  <Eye className='h-8 w-8 text-dibutano-orange' />
                </div>

                <div className='absolute -bottom-6 -left-6 bg-dibutano-gradient rounded-full p-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-rotate-12'>
                  <Target className='h-8 w-8 text-white' />
                </div>
              </div>
            </div>

            {/* Right Side - Vision and Mission Cards */}
            <div className='space-y-8'>
              {/* Vision Card */}
              <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-orange-50'>
                <CardHeader className='pb-6'>
                  <CardTitle className='text-xl text-dibutano-orange flex items-center gap-3'>
                    <Eye className='h-6 w-6' />
                    VISIÓN
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-base leading-relaxed text-gray-700'>
                    Ser líder en servicios de mantenimiento destacando por
                    nuestra profesionalidad y fiabilidad, generando confianza y
                    relaciones contractuales a largo plazo, innovando en nuevos
                    productos y servicios para diversificar nuestra actividad
                    acompañando la transición energética y la descarbonización
                    de nuestros clientes.
                  </p>
                </CardContent>
              </Card>

              {/* Mission Card */}
              <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-blue-50'>
                <CardHeader className='pb-6'>
                  <CardTitle className='text-xl text-dibutano-navy flex items-center gap-3'>
                    <Target className='h-6 w-6' />
                    MISIÓN
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-base leading-relaxed text-gray-700'>
                    Prestar servicios de mantenimiento, reparación y emergencias
                    de instalaciones de gas, garantizando la seguridad y
                    satisfacción de nuestros clientes mediante un equipo
                    altamente cualificado, tecnología avanzada y un compromiso
                    firme con la calidad y la innovación continua.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
