import {
  ArrowRight,
  Building2,
  Award,
  Users,
  Lightbulb,
  Factory,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onNavigateToHistory: () => void;
}

export function HomePage({ onNavigateToHistory }: HomePageProps) {
  return (
    <div className='min-h-screen'>
      {/* Hero Section */}
      <section className='relative bg-dibutano-gradient text-white py-24 px-4'>
        <div className='absolute inset-0 bg-black/20'></div>
        <div className='relative max-w-7xl mx-auto text-center'>
          <h1 className='text-4xl md:text-6xl mb-6'>
            Presentación de{' '}
            <span className='block'>
              <span className='italic'>di</span>
              <span className='uppercase'>BUTANO</span>
            </span>
          </h1>
          <p className='text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90'>
            20 años en permanente evolución
          </p>
          <p className='text-lg mb-12 max-w-4xl mx-auto'>
            Empresa líder en el sector del gas butano y energías renovables,
            comprometida con la innovación y el desarrollo sostenible desde
            2005.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Button
              size='lg'
              className='bg-white text-dibutano-navy hover:bg-gray-100'
              onClick={onNavigateToHistory}
            >
              Conoce Nuestra Historia
              <ArrowRight className='ml-2 h-5 w-5' />
            </Button>
            <Button
              size='lg'
              variant='outline'
              className='border-white text-white hover:bg-white hover:text-dibutano-navy'
            >
              Ver Servicios
            </Button>
          </div>
        </div>
      </section>

      {/* Nuestra Evolución */}
      <section id='evolucion' className='py-20 px-4 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl mb-4'>Nuestra Evolución</h2>
            <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
              Dos décadas de crecimiento continuo, innovación tecnológica y
              expansión de servicios
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <Card className='text-center'>
              <CardHeader>
                <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Building2 className='h-8 w-8 text-white' />
                </div>
                <CardTitle>2005-2010</CardTitle>
                <CardDescription>Fundación y Primeros Pasos</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Creación de la sociedad y establecimiento de los primeros
                  contratos de distribución oficial.
                </p>
              </CardContent>
            </Card>

            <Card className='text-center'>
              <CardHeader>
                <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Factory className='h-8 w-8 text-white' />
                </div>
                <CardTitle>2011-2020</CardTitle>
                <CardDescription>Expansión y Diversificación</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Contrato colaborador con Repsol, homologaciones e
                  incorporación de nuevas tecnologías.
                </p>
              </CardContent>
            </Card>

            <Card className='text-center'>
              <CardHeader>
                <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Lightbulb className='h-8 w-8 text-white' />
                </div>
                <CardTitle>2020-2025</CardTitle>
                <CardDescription>Innovación y Futuro</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Incorporación del hidrógeno y energías renovables. Proyección
                  hacia el futuro sostenible.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section id='mision' className='py-20 px-4'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl mb-4'>Misión y Visión</h2>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
            <Card className='border-dibutano-orange border-2'>
              <CardHeader>
                <CardTitle className='text-2xl text-dibutano-navy'>
                  Nuestra Misión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-lg leading-relaxed'>
                  Proporcionar soluciones energéticas seguras, eficientes y
                  sostenibles, garantizando el mejor servicio a nuestros
                  clientes mientras contribuimos al desarrollo de un futuro más
                  verde y responsable con el medio ambiente.
                </p>
              </CardContent>
            </Card>

            <Card className='border-dibutano-navy border-2'>
              <CardHeader>
                <CardTitle className='text-2xl text-dibutano-orange'>
                  Nuestra Visión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-lg leading-relaxed'>
                  Ser la empresa de referencia en el sector energético,
                  liderando la transición hacia energías renovables y
                  tecnologías limpias, manteniendo siempre nuestro compromiso
                  con la excelencia y la innovación.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Productos y Servicios */}
      <section id='productos' className='py-20 px-4 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl mb-4'>Productos y Servicios</h2>
            <p className='text-xl text-gray-600'>
              Soluciones completas para todas sus necesidades energéticas
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {[
              {
                title: 'Distribución de Butano',
                description:
                  'Servicio oficial de distribución con garantía de calidad y seguridad',
                icon: '🔥',
              },
              {
                title: 'Instalaciones',
                description:
                  'Instalación y mantenimiento de sistemas de gas profesionales',
                icon: '🔧',
              },
              {
                title: 'Energías Renovables',
                description: 'Soluciones sostenibles para un futuro más verde',
                icon: '🌱',
              },
              {
                title: 'Hidrógeno',
                description: 'Tecnologías innovadoras en hidrógeno verde',
                icon: '⚡',
              },
            ].map((service, index) => (
              <Card key={index} className='hover:shadow-lg transition-shadow'>
                <CardHeader className='text-center'>
                  <div className='text-4xl mb-4'>{service.icon}</div>
                  <CardTitle className='text-lg'>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-center text-gray-600'>
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Acreditaciones */}
      <section className='py-20 px-4'>
        <div className='max-w-7xl mx-auto text-center'>
          <h2 className='text-3xl md:text-4xl mb-12'>
            Acreditaciones y Certificaciones
          </h2>
          <div className='flex flex-wrap justify-center items-center gap-8 opacity-70'>
            <div className='flex items-center gap-2'>
              <Award className='h-8 w-8 text-dibutano-orange' />
              <span className='text-lg'>REPSOL Partner</span>
            </div>
            <div className='flex items-center gap-2'>
              <Award className='h-8 w-8 text-dibutano-navy' />
              <span className='text-lg'>NORTEGAS</span>
            </div>
            <div className='flex items-center gap-2'>
              <Award className='h-8 w-8 text-dibutano-orange' />
              <span className='text-lg'>Certificaciones ISO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id='contacto'
        className='py-20 px-4 bg-dibutano-gradient text-white'
      >
        <div className='max-w-7xl mx-auto text-center'>
          <h2 className='text-3xl md:text-4xl mb-12'>Contacto</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='flex flex-col items-center'>
              <Phone className='h-12 w-12 mb-4' />
              <h3 className='text-xl mb-2'>Teléfono</h3>
              <p>+34 XXX XXX XXX</p>
            </div>
            <div className='flex flex-col items-center'>
              <Mail className='h-12 w-12 mb-4' />
              <h3 className='text-xl mb-2'>Email</h3>
              <p>dibutano@dibutano.es</p>
            </div>
            <div className='flex flex-col items-center'>
              <MapPin className='h-12 w-12 mb-4' />
              <h3 className='text-xl mb-2'>Dirección</h3>
              <p>España</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 text-white py-8 px-4'>
        <div className='max-w-7xl mx-auto text-center'>
          <div className='flex items-center justify-center mb-4'>
            <span className='text-dibutano-navy text-2xl italic'>di</span>
            <span className='text-dibutano-orange text-2xl uppercase'>
              BUTANO
            </span>
          </div>
          <p className='text-gray-400'>
            © 2025 Dibutano. Todos los derechos reservados. | 20 años en
            permanente evolución
          </p>
        </div>
      </footer>
    </div>
  );
}
