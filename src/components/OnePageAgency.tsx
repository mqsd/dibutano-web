import { useState } from 'react';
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
  Calendar,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Target,
  Eye,
  Truck,
  Flame,
  Zap,
  Wrench,
  Settings,
  Gauge,
  AlertTriangle,
  Clock,
  Car,
  Fuel,
  CheckSquare,
} from 'lucide-react';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CertifiedStamp } from './CertifiedStamp';
import dibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';
import dibutanoOffice from 'figma:asset/555b66268b29611e3eb7d14cfa0a6b1a1ee8b6a6.png';
import dibutanoWorkspace from 'figma:asset/b691e89895c9eb156b8749cace840aa7ca6c8d31.png';
import oficinasMap from 'figma:asset/1cfc0b971e2a8303445419b8ff6388869faeb604.png';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  type: 'cambio' | 'hito' | 'ubicacion';
  logo?: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: '2005',
    title: 'Creación de la sociedad',
    description: 'Fundación de DiButano',
    type: 'cambio',
  },
  {
    year: '2005',
    title: 'Contrato de distribución y servicio oficial',
    description: 'Primer contrato oficial de distribución',
    type: 'hito',
    logo: 'REPSOL',
  },
  {
    year: '2007',
    title: 'Contrato colaborador y mantenedor zona Santander',
    description: 'Expansión hacia Cantabria',
    type: 'hito',
    logo: 'REPSOLGAS',
  },
  {
    year: '2011',
    title: 'Contrato colaborador y mantenedor zona oriental de Cantabria',
    description: 'Consolidación en el territorio cántabro',
    type: 'hito',
    logo: 'REPSOLGAS',
  },
  {
    year: '2013',
    title: 'Nombramiento directo',
    description: 'Reconocimiento oficial de la empresa',
    type: 'cambio',
  },
  {
    year: '2017',
    title: 'Cambio domicilio social a Santander vía protocolo',
    description: 'Reubicación estratégica',
    type: 'ubicacion',
  },
  {
    year: '2018',
    title: 'Contrato colaborador y mantenedor zona Cantabria',
    description: 'Ampliación de servicios regionales',
    type: 'hito',
  },
  {
    year: '2019',
    title: 'Cambio domicilio social a Santander mayor alcance',
    description: 'Expansión de la sede social',
    type: 'ubicacion',
  },
  {
    year: '2019',
    title: 'Nombramiento OC Agencia Rodríguez Vierna',
    description: 'Nuevas colaboraciones estratégicas',
    type: 'cambio',
  },
  {
    year: '2021',
    title: 'Homologación instalaciones Atlánticas PV',
    description: 'Certificación en energías fotovoltaicas',
    type: 'hito',
    logo: 'SOLAR',
  },
  {
    year: '2022',
    title: 'Inscripción nuevos socios',
    description: 'Ampliación del equipo directivo',
    type: 'cambio',
  },
  {
    year: '2022',
    title: 'Creación nueva marca',
    description: 'Renovación de imagen corporativa',
    type: 'hito',
    logo: 'diBUTANO',
  },
  {
    year: '2023',
    title: 'Cambio domicilio social a palacio san núñez domicilio NORTEGAS',
    description: 'Nueva ubicación estratégica',
    type: 'ubicacion',
  },
  {
    year: '2024',
    title: 'Apertura oficina zona Madrid',
    description: 'Expansión nacional',
    type: 'ubicacion',
  },
  {
    year: '2024',
    title: 'Contrato colaborador y mantenedor toda Cantabria',
    description: 'Cobertura completa regional',
    type: 'hito',
    logo: 'REPSOL',
  },
  {
    year: '2025',
    title: 'Prevista Apertura oficina nueva Castro Urdiales',
    description: 'Próxima expansión',
    type: 'ubicacion',
  },
  {
    year: '2025',
    title: 'Prevista creación nueva marca',
    description: 'Innovación en hidrógeno verde',
    type: 'hito',
    logo: 'diHIDROGENO',
  },
];

const getTypeColor = (type: string) => {
  switch (type) {
    case 'cambio':
      return 'bg-green-500';
    case 'hito':
      return 'bg-red-500';
    case 'ubicacion':
      return 'bg-blue-500';
    default:
      return 'bg-gray-500';
  }
};

export function OnePageAgency() {
  const [isTimelineExpanded, setIsTimelineExpanded] = useState(false);
  const visibleEvents = isTimelineExpanded
    ? timelineEvents
    : timelineEvents.slice(0, 5);

  const scrollToNext = () => {
    const element = document.getElementById('historia');
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  const toggleTimeline = () => {
    setIsTimelineExpanded(!isTimelineExpanded);
  };

  return (
    <div className='min-h-screen'>
      {/* Hero Section - Split Screen Layout with Gradient Background */}
      <section
        id='home'
        className='relative min-h-screen flex items-center bg-dibutano-gradient text-white overflow-hidden'
      >
        <div className='absolute inset-0 bg-black/20'></div>

        {/* Background pattern */}
        <div className='absolute inset-0 opacity-10'>
          <div
            className='absolute inset-0'
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen py-20'>
            {/* Left Side - Content */}
            <div className='space-y-8 lg:pr-8'>
              <div className='space-y-6'>
                <div className='mb-6'>
                  <img
                    src={dibutanoLogo}
                    alt='Dibutano Logo'
                    className='h-16 md:h-20 lg:h-24 w-auto drop-shadow-lg'
                  />
                </div>

                <div className='space-y-4'>
                  <p className='text-2xl md:text-3xl lg:text-4xl opacity-90'>
                    20 años en permanente evolución
                  </p>
                  <p className='text-lg md:text-xl opacity-80 leading-relaxed max-w-lg'>
                    Empresa líder en el sector del gas butano y energías
                    renovables, comprometida con la innovación y el desarrollo
                    sostenible desde 2005.
                  </p>
                </div>
              </div>

              <div className='flex flex-col sm:flex-row gap-4'>
                <Button
                  size='lg'
                  className='bg-white text-dibutano-navy hover:bg-gray-100 text-lg px-8 py-4 h-auto shadow-lg'
                  onClick={() => scrollToNext()}
                >
                  Descubre Nuestra Historia
                  <ArrowRight className='ml-2 h-6 w-6' />
                </Button>
                <Button
                  size='lg'
                  variant='outline'
                  className='border-2 border-white text-white hover:bg-white hover:text-dibutano-navy text-lg px-8 py-4 h-auto'
                >
                  Ver Servicios
                </Button>
              </div>

              {/* Stats */}
              <div className='grid grid-cols-2 gap-6 pt-8 border-t border-white/20'>
                <div>
                  <div className='text-3xl text-white mb-1'>300K+</div>
                  <div className='text-sm text-white/70'>
                    Clientes Atendidos
                  </div>
                </div>
                <div>
                  <div className='text-3xl text-white mb-1'>5M+</div>
                  <div className='text-sm text-white/70'>
                    Botellas Distribuidas
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Office Image */}
            <div className='relative lg:pl-8'>
              <div className='relative group'>
                {/* Background decoration */}
                <div className='absolute -inset-4 bg-white/20 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300'></div>

                {/* Main image container */}
                <div className='relative bg-white p-2 rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:-translate-y-2'>
                  <img
                    src={dibutanoOffice}
                    alt='Dibutano Office'
                    className='w-full h-auto rounded-xl object-cover'
                  />

                  {/* Overlay with subtle branding */}
                  <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg'>
                    <div className='flex items-center gap-2'>
                      <img
                        src={dibutanoLogo}
                        alt='Dibutano Logo'
                        className='h-6 w-auto'
                      />
                      <span className='text-sm text-gray-600'>
                        Santander, España
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className='absolute -top-6 -right-6 bg-white rounded-full p-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:rotate-12'>
                  <Building2 className='h-8 w-8 text-dibutano-orange' />
                </div>

                <div className='absolute -bottom-6 -left-6 bg-white/20 backdrop-blur-sm rounded-full p-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-rotate-12'>
                  <Factory className='h-8 w-8 text-white' />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce'>
          <button
            onClick={scrollToNext}
            className='text-white/70 hover:text-white transition-colors'
          >
            <ChevronDown className='h-8 w-8' />
          </button>
        </div>
      </section>

      {/* Timeline Section - Compact Design */}
      <section id='historia' className='py-16 px-4 bg-gray-50'>
        <div className='max-w-6xl mx-auto'>
          {/* Header */}
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-5xl mb-6 text-gray-900'>
              Nuestra Historia
            </h2>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-10 md:h-12 w-auto'
              />
            </div>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              Un recorrido por dos décadas de crecimiento, innovación y
              compromiso con la excelencia
            </p>
          </div>

          {/* Legend */}
          <div className='flex flex-wrap justify-center gap-4 mb-10'>
            <Badge
              variant='secondary'
              className='flex items-center gap-2 px-3 py-1 text-sm'
            >
              <div className='w-3 h-3 rounded-full bg-green-500'></div>
              Cambios societarios
            </Badge>
            <Badge
              variant='secondary'
              className='flex items-center gap-2 px-3 py-1 text-sm'
            >
              <div className='w-3 h-3 rounded-full bg-red-500'></div>
              Hitos Contractuales
            </Badge>
            <Badge
              variant='secondary'
              className='flex items-center gap-2 px-3 py-1 text-sm'
            >
              <div className='w-3 h-3 rounded-full bg-blue-500'></div>
              Nuevas ubicaciones
            </Badge>
          </div>

          {/* Timeline Container with Gradient Effect */}
          <div className='relative'>
            {/* Timeline Content */}
            <div className='relative'>
              {/* Timeline line */}
              <div
                className='absolute left-1/2 transform -translate-x-1/2 w-1 bg-dibutano-orange'
                style={{
                  height: isTimelineExpanded
                    ? 'calc(100% - 2rem)'
                    : 'calc(100% - 4rem)',
                }}
              ></div>

              {/* Events */}
              <div className='space-y-8'>
                {visibleEvents.map((event, index) => (
                  <div
                    key={index}
                    className={`flex items-center transition-all duration-300 ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div
                      className={`w-1/2 ${
                        index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'
                      }`}
                    >
                      <Card className='hover:shadow-lg transition-all duration-300 border-0 shadow-md'>
                        <CardContent className='p-5'>
                          <div
                            className={`flex items-center gap-3 mb-3 ${
                              index % 2 === 0 ? 'justify-end' : 'justify-start'
                            }`}
                          >
                            <div
                              className={`w-3 h-3 rounded-full ${getTypeColor(
                                event.type
                              )}`}
                            ></div>
                            <Badge
                              variant='outline'
                              className='text-dibutano-orange border-dibutano-orange text-sm px-2 py-1'
                            >
                              {event.year}
                            </Badge>
                          </div>
                          <h3 className='text-lg mb-2'>{event.title}</h3>
                          <p className='text-gray-600 text-sm mb-3 leading-relaxed'>
                            {event.description}
                          </p>
                          {event.logo && (
                            <div className='text-xs text-dibutano-navy bg-gray-100 px-2 py-1 rounded inline-block'>
                              {event.logo}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>

                    {/* Timeline dot */}
                    <div className='relative z-10'>
                      <div className='w-6 h-6 bg-white border-3 border-dibutano-orange rounded-full shadow-md'></div>
                    </div>

                    <div className='w-1/2'></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gradient fade effect when collapsed - positioned to cover bottom of timeline */}
            {!isTimelineExpanded && (
              <div className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent pointer-events-none'></div>
            )}
          </div>

          {/* Expand/Collapse Button - positioned below the gradient */}
          <div className='flex justify-center mt-12 relative z-20'>
            <Button
              onClick={toggleTimeline}
              className='bg-dibutano-orange hover:bg-dibutano-orange/90 text-white px-8 py-3 text-base shadow-lg border-0'
              size='lg'
            >
              {isTimelineExpanded ? (
                <>
                  Ocultar historia
                  <ChevronUp className='ml-2 h-5 w-5' />
                </>
              ) : (
                <>
                  Ver la historia completa
                  <ChevronDown className='ml-2 h-5 w-5' />
                </>
              )}
            </Button>
          </div>

          {/* Footer banner - only show when expanded */}
          {isTimelineExpanded && (
            <div className='mt-16 bg-dibutano-gradient text-white py-6 px-8 rounded-xl text-center shadow-lg'>
              <p className='text-xl'>20 años en permanente evolución</p>
            </div>
          )}
        </div>
      </section>

      {/* Detailed Evolution Section */}
      <section className='py-20 px-4 bg-white'>
        <div className='max-w-7xl mx-auto'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-8 text-gray-900'>
              Nuestra evolución
            </h2>
            <div className='flex items-center justify-center mb-8'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-12 md:h-14 w-auto'
              />
            </div>
          </div>

          {/* Evolution Details */}
          <div className='max-w-5xl mx-auto space-y-8'>
            <div className='flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                <span className='text-dibutano-navy'>Dibutano, S.L.</span> fue{' '}
                <strong>fundada en 2005</strong> y sus primeras actividades han
                estado ligadas a <strong>Repsol Butano SA</strong>, como{' '}
                <strong>instaladora-colaboradora de receptoras de gas</strong> y
                como <strong>empresa distribuidora</strong>, con ventas {'>'} 5
                millones de botellas de butano y la atención del servicio
                oficial con mas de <strong>300.000 clientes</strong> en
                Santander y su entorno.
              </p>
            </div>

            <div className='flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2007</strong> mejora estatus colaboración para ser{' '}
                <strong>Servicio Repsol Gas</strong> de la zona oriental de
                Cantabria con obligación de atender a{' '}
                <strong>18.000 clientes</strong> de propano canalizado y{' '}
                <strong>700 clientes</strong> de depósitos de gas a granel.
              </p>
            </div>

            <div className='flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2016</strong> creamos un{' '}
                <strong>producto propio dirigido a viviendas</strong> para
                mantenimiento de instalación receptora y caldera incluyendo
                emergencias, consiguiendo incrementar nuestra cartera de
                clientes hasta los <strong>2.000 actuales</strong>.
              </p>
            </div>

            <div className='flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2018</strong> <strong>Nortegas</strong> compra las
                instalaciones de suministro de gas a Repsol y{' '}
                <strong>confía en nuestra empresa</strong> para llevar los
                mantenimientos, reparaciones y emergencias de las instalaciones
                y depósitos de gas propano.
              </p>
            </div>

            <div className='flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2022</strong>, Dibutano se hace cargo con el{' '}
                <strong>
                  mantenimiento de todas las calderas e instalaciones receptoras
                  de gas natural
                </strong>{' '}
                de Repsol, incluyendo la atención de emergencias, de unos{' '}
                <strong>11.000 clientes</strong> en toda Cantabria.
              </p>
            </div>

            <div className='flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                En <strong>2024</strong>{' '}
                <strong>Repsol encarga los mantenimientos</strong>, reparaciones
                y emergencias de todas las instalaciones de depósitos en
                Cantabria, <strong>duplicando las instalaciones</strong>{' '}
                confiadas hasta ese momento en nuestra empresa.
              </p>
            </div>

            <div className='flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
              <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
              <p className='text-lg leading-relaxed text-gray-700'>
                <strong>Adicionalmente</strong>, en todo este camino bien
                directamente o bien con sus socios y/o colaboradores, se han
                ejecutado <strong>mas de 1000 depósitos</strong> y{' '}
                <strong>
                  mas de 5000 instalaciones receptoras con calderas de gas
                </strong>
                .
              </p>
            </div>
          </div>

          {/* Evolution Footer Banner */}
        </div>
      </section>

      {/* Nuestra Evolución Cards */}
      <section id='evolucion' className='py-24 px-4 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-20'>
            <h2 className='text-4xl md:text-6xl mb-8 text-gray-900'>
              Nuestra Evolución
            </h2>
            <p className='text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed'>
              Dos décadas de crecimiento continuo, innovación tecnológica y
              expansión de servicios que nos han consolidado como líderes del
              sector
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
            <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group'>
              <CardHeader className='pb-8'>
                <div className='w-20 h-20 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300'>
                  <Building2 className='h-10 w-10 text-white' />
                </div>
                <CardTitle className='text-2xl'>2005-2010</CardTitle>
                <CardDescription className='text-lg'>
                  Fundación y Primeros Pasos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-lg leading-relaxed'>
                  Creación de la sociedad y establecimiento de los primeros
                  contratos de distribución oficial.
                </p>
              </CardContent>
            </Card>

            <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group'>
              <CardHeader className='pb-8'>
                <div className='w-20 h-20 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300'>
                  <Factory className='h-10 w-10 text-white' />
                </div>
                <CardTitle className='text-2xl'>2011-2020</CardTitle>
                <CardDescription className='text-lg'>
                  Expansión y Diversificación
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-lg leading-relaxed'>
                  Contrato colaborador con Repsol, homologaciones e
                  incorporación de nuevas tecnologías.
                </p>
              </CardContent>
            </Card>

            <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group'>
              <CardHeader className='pb-8'>
                <div className='w-20 h-20 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300'>
                  <Lightbulb className='h-10 w-10 text-white' />
                </div>
                <CardTitle className='text-2xl'>2020-2025</CardTitle>
                <CardDescription className='text-lg'>
                  Innovación y Futuro
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-lg leading-relaxed'>
                  Incorporación del hidrógeno y energías renovables. Proyección
                  hacia el futuro sostenible.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Visión y Misión - Updated Section */}
      <section id='mision' className='py-24 px-4 bg-white'>
        <div className='max-w-7xl mx-auto'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-8 text-gray-900'>
              Visión y Misión
            </h2>
            <div className='flex items-center justify-center mb-8'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-12 md:h-14 w-auto'
              />
            </div>
          </div>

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
                    src={dibutanoWorkspace}
                    alt='Dibutano Workspace'
                    className='w-full h-auto rounded-xl object-cover'
                  />

                  {/* Overlay with subtle branding */}
                  <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg'>
                    <div className='flex items-center gap-2'>
                      <img
                        src={dibutanoLogo}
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
                  <CardTitle className='text-2xl text-dibutano-orange flex items-center gap-3'>
                    <Eye className='h-8 w-8' />
                    VISIÓN
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-lg leading-relaxed text-gray-700'>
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
                  <CardTitle className='text-2xl text-dibutano-navy flex items-center gap-3'>
                    <Target className='h-8 w-8' />
                    MISIÓN
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-lg leading-relaxed text-gray-700'>
                    Seguir creciendo en el mercado de Cantabria e iniciar la
                    actividad en otras provincias colindantes, ofreciéndonos a
                    las empresas tractoras para realizar nuevas actividades,
                    manteniendo la excelencia en la atención de nuestros
                    clientes, apoyándonos en un equipo motivado y formado para
                    las nuevas actividades a desarrollar.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Footer Banner */}
        </div>
      </section>

      {/* Productos y Servicios - Updated Section */}
      <section id='productos' className='py-24 px-4 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-8 text-gray-900'>
              Productos y Servicios
            </h2>
            <div className='flex items-center justify-center mb-8'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-12 md:h-14 w-auto'
              />
            </div>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16'>
            {/* PRODUCTOS Section */}
            <div className='space-y-8'>
              <h3 className='text-2xl md:text-3xl text-dibutano-orange mb-8'>
                Productos
              </h3>

              {/* Ejecución de instalaciones de gas */}
              <div className='bg-white rounded-lg p-6 shadow-lg'>
                <h4 className='text-xl mb-4 text-dibutano-navy flex items-center gap-2'>
                  <Settings className='h-6 w-6' />
                  Ejecución de instalaciones de gas
                </h4>
                <p className='text-gray-600 mb-4'>(principalmente GLP y GN):</p>
                <div className='space-y-3'>
                  <div className='flex items-center gap-3'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-gray-700'>
                      Depósitos fijos GLP todo tipo de clientes
                    </span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-gray-700'>Vaporizadores</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-gray-700'>Autogas en skid</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-gray-700'>
                      Gas envasado en depósitos móviles
                    </span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span className='text-gray-700'>
                      Receptoras y bocas de carga desplazadas
                    </span>
                  </div>
                </div>
              </div>

              {/* Venta y tramitación de contratos */}
              <div className='bg-white rounded-lg p-6 shadow-lg'>
                <h4 className='text-xl mb-4 text-dibutano-navy flex items-center gap-2'>
                  <Building2 className='h-6 w-6' />
                  Venta y tramitación de contratos
                </h4>
                <p className='text-gray-600 mb-4'>de:</p>
                <div className='space-y-3'>
                  <div className='flex items-center gap-3'>
                    <Truck className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>Suministro de GLP</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Flame className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>
                      Suministro de Gas Natural
                    </span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Zap className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>
                      Suministro de Energía Eléctrica
                    </span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Wrench className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>Mantenimiento de Gas</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Zap className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>
                      Mantenimiento de electricidad
                    </span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Factory className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>
                      Mantenimiento de Calderas
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* SERVICIOS Section */}
            <div className='space-y-8'>
              <h3 className='text-2xl md:text-3xl text-dibutano-navy mb-8'>
                Servicios
              </h3>

              {/* Service Items */}
              <div className='space-y-4'>
                <div className='bg-white rounded-lg p-4 shadow-md border-l-4 border-dibutano-orange'>
                  <div className='flex items-start gap-3'>
                    <Badge
                      variant='outline'
                      className='text-dibutano-orange border-dibutano-orange'
                    >
                      1
                    </Badge>
                    <div>
                      <p className='text-gray-700'>
                        <strong>Mantenimiento preventivo</strong> mediante
                        pruebas de aparatos a presión, inspecciones/revisiones,
                        inertizados y desgasificados de instalaciones de:
                      </p>
                      <div className='mt-2 space-y-1 text-sm text-gray-600'>
                        <div>• Instalaciones de gas de todo tipo</div>
                        <div>
                          • Centros de almacenamiento en depósitos fijos de GLP
                        </div>
                        <div>• Vaporizadores</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='bg-white rounded-lg p-4 shadow-md border-l-4 border-dibutano-orange'>
                  <div className='flex items-start gap-3'>
                    <Badge
                      variant='outline'
                      className='text-dibutano-orange border-dibutano-orange'
                    >
                      2
                    </Badge>
                    <div>
                      <p className='text-gray-700'>
                        <strong>Control y gestión de pedidos de gas</strong>{' '}
                        para de llenado de depósitos.
                      </p>
                    </div>
                  </div>
                </div>

                <div className='bg-white rounded-lg p-4 shadow-md border-l-4 border-dibutano-orange'>
                  <div className='flex items-start gap-3'>
                    <Badge
                      variant='outline'
                      className='text-dibutano-orange border-dibutano-orange'
                    >
                      3
                    </Badge>
                    <div>
                      <p className='text-gray-700'>
                        <strong>
                          Sistema de Atención de averías, urgencias y
                          emergencias
                        </strong>{' '}
                        24/7
                      </p>
                    </div>
                  </div>
                </div>

                <div className='bg-white rounded-lg p-4 shadow-md border-l-4 border-dibutano-orange'>
                  <div className='flex items-start gap-3'>
                    <Badge
                      variant='outline'
                      className='text-dibutano-orange border-dibutano-orange'
                    >
                      4
                    </Badge>
                    <div>
                      <p className='text-gray-700'>
                        <strong>Mantenimiento correctivo</strong> de
                        instalaciones de gas
                      </p>
                    </div>
                  </div>
                </div>

                <div className='bg-white rounded-lg p-4 shadow-md border-l-4 border-dibutano-orange'>
                  <div className='flex items-start gap-3'>
                    <Badge
                      variant='outline'
                      className='text-dibutano-orange border-dibutano-orange'
                    >
                      5
                    </Badge>
                    <div>
                      <p className='text-gray-700'>
                        <strong>Reparación de calderas</strong> multimarca
                      </p>
                    </div>
                  </div>
                </div>

                <div className='bg-white rounded-lg p-4 shadow-md border-l-4 border-dibutano-orange'>
                  <div className='flex items-start gap-3'>
                    <Badge
                      variant='outline'
                      className='text-dibutano-orange border-dibutano-orange'
                    >
                      6
                    </Badge>
                    <div>
                      <p className='text-gray-700'>
                        <strong>Mantenimiento preventivo</strong> instalaciones
                        eléctricas y fotovoltaicas
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Acreditaciones y Certificaciones Section */}
      <section id='acreditaciones' className='py-24 px-4 bg-white'>
        <div className='max-w-7xl mx-auto'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-8 text-gray-900'>
              Acreditaciones y Certificaciones
            </h2>
            <div className='flex items-center justify-center mb-8'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-12 md:h-14 w-auto'
              />
            </div>
          </div>

          {/* Split Layout - Certified Badge Left, Certifications Right */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-start'>
            {/* Left Side - Certified Stamp */}
            <div className='flex justify-center lg:justify-start'>
              <div className='relative'>
                <CertifiedStamp className='w-80 h-80 drop-shadow-lg hover:scale-105 transition-transform duration-300' />
              </div>
            </div>

            {/* Right Side - Certifications List */}
            <div className='space-y-6'>
              <div className='space-y-4'>
                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Empresa instaladora categoría EG-A con Registro 39-102.
                  </p>
                </div>

                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Empresa instaladora instalaciones térmicas categoría EI-A/B
                    con registro 39-347
                  </p>
                </div>

                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Empresa mantenedora instalaciones térmicas categoría Em-A/B
                    con registro 39-347.
                  </p>
                </div>

                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Empresa instaladora de instalaciones eléctricas de BT con
                    registro B 39-50446
                  </p>
                </div>

                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Empresa acreditada sector de construcción con registro
                    06/39/0003232 REA
                  </p>
                </div>

                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Certificación AENOR sistema Gestión de Calidad 9001
                  </p>
                </div>

                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Certificación AENOR sistema Gestión Ambiental 14001
                  </p>
                </div>

                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Certificación AENOR sistema Seguridad y Salud en el trabajo
                    45001.
                  </p>
                </div>

                <div className='flex items-start gap-3'>
                  <CheckSquare className='h-5 w-5 text-dibutano-orange mt-1 flex-shrink-0' />
                  <p className='text-lg text-gray-700'>
                    Empresa certificada en REPRO, Alianza de Seguridad
                    C2012RCD01448 y registrada para el tratamiento de Residuos
                    Peligrosos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id='contacto' className='py-24 px-4 bg-white'>
        <div className='max-w-7xl mx-auto'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-8 text-gray-900'>
              Oficinas
            </h2>
            <div className='flex items-center justify-center mb-8'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-12 md:h-14 w-auto'
              />
            </div>
            <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
              Nuestra presencia en Cantabria nos permite brindar un servicio
              cercano y eficiente a todos nuestros clientes
            </p>
          </div>

          {/* Map and Contact Info Layout */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16'>
            {/* Left Side - Google Maps */}
            <div className='relative'>
              <div className='bg-white p-4 rounded-2xl shadow-2xl'>
                <div className='h-96 rounded-xl overflow-hidden'>
                  <iframe
                    src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d295074.0785929636!2d-4.2065!3d43.4623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4938a3a89b6749%3A0x5305f5f3c17df!2sSantander%2C%20Cantabria%2C%20Spain!5e0!3m2!1sen!2sus!4v1642089000000!5m2!1sen!2sus'
                    width='100%'
                    height='100%'
                    style={{ border: 0 }}
                    allowFullScreen
                    loading='lazy'
                    referrerPolicy='no-referrer-when-downgrade'
                    title='Oficinas Dibutano en Cantabria'
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Information */}
            <div className='space-y-8'>
              <Card className='border-0 shadow-xl bg-dibutano-gradient text-white'>
                <CardContent className='p-8'>
                  <h3 className='text-2xl mb-6'>Información de Contacto</h3>
                  <div className='space-y-4'>
                    <div className='flex items-center gap-4'>
                      <Phone className='h-6 w-6 text-white' />
                      <div>
                        <p className='text-lg'>Teléfono:</p>
                        <p className='text-xl'>942 22 18 00</p>
                      </div>
                    </div>
                    <div className='flex items-center gap-4'>
                      <Mail className='h-6 w-6 text-white' />
                      <div>
                        <p className='text-lg'>Email:</p>
                        <p className='text-xl'>dibutano@dibutano.es</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className='bg-gray-50 p-6 rounded-xl'>
                <h4 className='text-lg text-gray-700 mb-3'>
                  Ubicaciones principales:
                </h4>
                <div className='space-y-2 text-gray-600'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span>Santander - Sede Principal</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span>Maliaño - Punto de venta</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                    <span>Castro Urdiales - Próxima apertura 2025</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Office Details - 3 Cards Below */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {/* Santander Office */}
            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white group'>
              <CardHeader className='pb-4'>
                <CardTitle className='text-2xl text-dibutano-navy flex items-center gap-3'>
                  <div className='w-8 h-8 bg-dibutano-gradient rounded-full flex items-center justify-center text-white text-lg'>
                    1
                  </div>
                  Santander
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-3'>
                  <div className='flex items-center gap-3'>
                    <Building2 className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-lg text-gray-700'>
                      Sede Principal
                    </span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Users className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>10 Puestos de trabajo</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Factory className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>Almacén principal</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Maliaño Office */}
            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white group'>
              <CardHeader className='pb-4'>
                <CardTitle className='text-2xl text-dibutano-navy flex items-center gap-3'>
                  <div className='w-8 h-8 bg-dibutano-gradient rounded-full flex items-center justify-center text-white text-lg'>
                    2
                  </div>
                  Maliaño
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-3'>
                  <div className='flex items-center gap-3'>
                    <Building2 className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-lg text-gray-700'>
                      Punto de venta
                    </span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Users className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>Atención al cliente</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Castro Urdiales Office */}
            <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-orange-50 group'>
              <CardHeader className='pb-4'>
                <CardTitle className='text-2xl text-dibutano-orange flex items-center gap-3'>
                  <div className='w-8 h-8 bg-dibutano-gradient rounded-full flex items-center justify-center text-white text-lg'>
                    3
                  </div>
                  Castro Urdiales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-3'>
                  <div className='flex items-center gap-3'>
                    <Clock className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-lg text-dibutano-orange'>
                      Próxima apertura
                    </span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Calendar className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>Prevista para 2025</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <Building2 className='h-5 w-5 text-dibutano-orange' />
                    <span className='text-gray-700'>Expansión territorial</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Banner */}
          <div className='mt-16 bg-dibutano-gradient text-white py-8 px-8 rounded-xl text-center shadow-lg'>
            <h3 className='text-2xl mb-4'>Medios propios</h3>
            <p className='text-lg opacity-90'>
              Cobertura completa en toda Cantabria con nuestros propios recursos
            </p>
            <div className='mt-6 pt-6 border-t border-white/20'>
              <div className='flex flex-wrap justify-center items-center gap-8 opacity-90'>
                <div className='flex items-center gap-3'>
                  <Award className='h-8 w-8' />
                  <span className='text-lg'>REPSOL Partner</span>
                </div>
                <div className='flex items-center gap-3'>
                  <Award className='h-8 w-8' />
                  <span className='text-lg'>NORTEGAS</span>
                </div>
                <div className='flex items-center gap-3'>
                  <Award className='h-8 w-8' />
                  <span className='text-lg'>Certificaciones ISO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 text-white py-12 px-4'>
        <div className='max-w-7xl mx-auto text-center'>
          <div className='flex items-center justify-center mb-6'>
            <img
              src={dibutanoLogo}
              alt='Dibutano Logo'
              className='h-8 md:h-10 w-auto opacity-80 hover:opacity-100 transition-opacity duration-200'
            />
          </div>
          <p className='text-gray-400 text-lg'>
            © 2025 Dibutano. Todos los derechos reservados. | 20 años en
            permanente evolución
          </p>
        </div>
      </footer>
    </div>
  );
}
