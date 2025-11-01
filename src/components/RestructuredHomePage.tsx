import image_a780a60945c68bf05a876f322310d554e3460990 from 'figma:asset/a780a60945c68bf05a876f322310d554e3460990.png';
import image_cea8769e86d60905091b488062863d17ea473cb2 from 'figma:asset/cea8769e86d60905091b488062863d17ea473cb2.png';
import image_9dc0bd0ee3f1a3587d0fe359ff108bbe192e1702 from 'figma:asset/9dc0bd0ee3f1a3587d0fe359ff108bbe192e1702.png';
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
  ChevronsRight,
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
  ExternalLink,
  Star,
  UserCheck,
  HardHat,
  Cog,
  Network,
  Handshake,
  Sun,
  ShieldCheck,
  Package,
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
import { Timeline } from './Timeline';
import DibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';
import DibutanoOffice from 'figma:asset/555b66268b29611e3eb7d14cfa0a6b1a1ee8b6a6.png';
import DibutanoWorkspace from 'figma:asset/b691e89895c9eb156b8749cace840aa7ca6c8d31.png';
import mediosPropiosImage from 'figma:asset/8d0a394875350dae58ff1e08b7faabdad66719e8.png';
import project1Image from 'figma:asset/4435e47c960db028efde155f575caec39fb362a9.png';
import project2Image from 'figma:asset/cea8769e86d60905091b488062863d17ea473cb2.png';
import project3Image from 'figma:asset/875b32942c492d3340c15cd02653dab988463ac3.png';
import hidrogenoInfoImage from 'figma:asset/b65a10a045aa2195f900140264ddf5bc28806b9a.png';
import certificationStamp from 'figma:asset/a5b4bf7ce494e3a28f633b0e807530d3e1f513c0.png';

export function RestructuredHomePage({
  onGoToPortfolio,
}: {
  onGoToPortfolio: () => void;
}) {
  const [isTimelineExpanded, setIsTimelineExpanded] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className='min-h-screen'>
      {/* 1. INICIO - Hero Section */}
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
                    src={DibutanoLogo}
                    alt='Dibutano Logo'
                    className='h-16 md:h-20 lg:h-24 w-auto drop-shadow-lg'
                  />
                </div>

                <div className='space-y-4'>
                  <p className='text-xl md:text-2xl lg:text-3xl opacity-90'>
                    20 años en permanente evolución
                  </p>
                  <p className='text-base md:text-lg opacity-80 leading-relaxed max-w-lg'>
                    Empresa líder en el sector de la instalación y mantenimiento
                    de gas y energías renovables, comprometida con la innovación
                    y el desarrollo sostenible desde 2005.
                  </p>
                </div>
              </div>

              <div className='flex flex-col sm:flex-row gap-4'>
                <Button
                  size='lg'
                  className='bg-white text-dibutano-navy hover:bg-gray-100 text-base px-8 py-4 h-auto shadow-lg'
                  onClick={() => scrollToSection('historia')}
                >
                  Descubre Nuestra Historia
                  <ArrowRight className='ml-2 h-5 w-5' />
                </Button>
                <Button
                  size='lg'
                  className='bg-white text-dibutano-navy hover:bg-gray-100 text-base px-8 py-4 h-auto shadow-lg'
                  onClick={() => scrollToSection('productos')}
                >
                  Ver Servicios
                </Button>
              </div>

              {/* Stats */}
              <div className='grid grid-cols-2 gap-6 pt-8 border-t border-white/20'>
                <div>
                  <div className='text-2xl md:text-3xl text-white mb-1'>
                    300K+
                  </div>
                  <div className='text-sm text-white/70'>
                    Clientes Atendidos
                  </div>
                </div>
                <div>
                  <div className='text-2xl md:text-3xl text-white mb-1'>
                    10K+
                  </div>
                  <div className='text-sm text-white/70'>
                    Instalaciones hechas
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
                    src={DibutanoOffice}
                    alt='Dibutano Office'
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
                        Azoños, Cantabria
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
            onClick={() => scrollToSection('historia')}
            className='text-white/70 hover:text-white transition-colors'
          >
            <ChevronDown className='h-8 w-8' />
          </button>
        </div>
      </section>

      {/* 2. NOSOTROS - Combined Section */}
      <section className='py-16 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-6 text-gray-900'>
              Nuestra Historia
            </h2>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={DibutanoLogo}
                alt='Dibutano Logo'
                className='h-10 md:h-12 w-auto'
              />
            </div>
            <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
              Conoce nuestra historia, visión y el equipo que hace posible
              nuestro crecimiento continuo
            </p>
          </div>

          {/* Historia Timeline */}
          <div id='historia' className='mb-20'>
            <Timeline
              isExpanded={isTimelineExpanded}
              onToggle={() => setIsTimelineExpanded(!isTimelineExpanded)}
            />
          </div>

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
            <div className='max-w-5xl mx-auto space-y-8 pb-16'>
              <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
                <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
                <p className='text-lg leading-relaxed text-gray-700'>
                  <span className='text-dibutano-navy'>Dibutano, S.L.</span> fue{' '}
                  <strong>fundada en 2005</strong> y sus primeras actividades
                  han estado ligadas a <strong>Repsol Butano SA</strong>, como
                  <strong>
                    {' '}
                    instaladora-colaboradora de receptoras de gas{' '}
                  </strong>{' '}
                  y como <strong>empresa distribuidora</strong>, con ventas &gt;
                  5 millones de botellas de butano y la atención del servicio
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
                  mantenimientos, reparaciones y emergencias de las
                  instalaciones y depósitos de gas propano.
                </p>
              </div>
              <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
                <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
                <p className='text-lg leading-relaxed text-gray-700'>
                  En <strong>2022</strong>, Dibutano se hace cargo con el{' '}
                  <strong>
                    mantenimiento de todas las calderas e instalaciones
                    receptoras de gas natural{' '}
                  </strong>
                  de Repsol, incluyendo la atención de emergencias, de unos{' '}
                  <strong>11.000 clientes</strong> en toda Cantabria.
                </p>
              </div>
              <div className='bg-white flex items-start gap-4 p-6 bg-gray-50 rounded-lg border-l-4 border-dibutano-orange'>
                <ChevronRight className='h-6 w-6 text-dibutano-orange mt-1 flex-shrink-0' />
                <p className='text-lg leading-relaxed text-gray-700'>
                  En <strong>2024</strong>{' '}
                  <strong>Repsol encarga los mantenimientos</strong>,
                  reparaciones y emergencias de todas las instalaciones de
                  depósitos en Cantabria,{' '}
                  <strong>duplicando las instalaciones</strong> confiadas hasta
                  ese momento en nuestra empresa.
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

          {/* Visión y Misión */}
          <div id='vision-mision' className='mb-20'>
            <div className='text-center mb-12'>
              <h3 className='text-2xl md:text-4xl mb-4 text-gray-900'>
                Visión y Misión
              </h3>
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
                      nuestra profesionalidad y fiabilidad, generando confianza
                      y relaciones contractuales a largo plazo, innovando en
                      nuevos productos y servicios para diversificar nuestra
                      actividad acompañando la transición energética y la
                      descarbonización de nuestros clientes.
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
                      Prestar servicios de mantenimiento, reparación y
                      emergencias de instalaciones de gas, garantizando la
                      seguridad y satisfacción de nuestros clientes mediante un
                      equipo altamente cualificado, tecnología avanzada y un
                      compromiso firme con la calidad y la innovación continua.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Equipo - Team Overview */}
          <div id='equipo' className='mb-12'>
            <div className='text-center mb-12'>
              <h3 className='text-2xl md:text-4xl mb-4 text-gray-900'>
                Nuestro Equipo
              </h3>
              <p className='text-base text-gray-600 max-w-2xl mx-auto'>
                Profesionales comprometidos con la excelencia y la innovación
              </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
              <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
                <CardHeader className='pb-6'>
                  <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Users className='h-8 w-8 text-white' />
                  </div>
                  <CardTitle className='text-xl'>Equipo Técnico</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-gray-600'>
                    Técnicos especializados con más de 15 años de experiencia en
                    instalaciones de gas
                  </p>
                </CardContent>
              </Card>

              <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
                <CardHeader className='pb-6'>
                  <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Lightbulb className='h-8 w-8 text-white' />
                  </div>
                  <CardTitle className='text-xl'>Innovación</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-gray-600'>
                    Departamento dedicado al desarrollo de nuevas tecnologías y
                    energías renovables
                  </p>
                </CardContent>
              </Card>

              <Card className='text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
                <CardHeader className='pb-6'>
                  <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Award className='h-8 w-8 text-white' />
                  </div>
                  <CardTitle className='text-xl'>Calidad</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-gray-600'>
                    Compromiso con los más altos estándares de calidad y
                    certificaciones del sector
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Medios Propios - Detailed Resources */}
            <div className='mt-16'>
              <div className='text-center mb-12'>
                <h4 className='text-xl md:text-2xl mb-4 text-gray-900'>
                  Medios Propios
                </h4>
                <p className='text-base text-gray-600 max-w-3xl mx-auto'>
                  Conoce en detalle nuestros recursos humanos, equipamiento
                  técnico y formación especializada
                </p>
              </div>

              {/* Detailed breakdown */}
              <div className='relative'>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                  {/* Plantilla */}
                  <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
                    <CardHeader>
                      <CardTitle className='text-lg flex items-center gap-3'>
                        <UserCheck className='h-6 w-6 text-dibutano-orange' />
                        Plantilla
                      </CardTitle>
                    </CardHeader>
                    <CardContent className='space-y-3'>
                      <div className='space-y-2'>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                          <span className='text-sm'>
                            Directora Comercial con prolongada gestión servicios
                            de gas
                          </span>
                        </div>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                          <span className='text-sm'>
                            Dirección Técnica y Calidad
                          </span>
                        </div>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                          <span className='text-sm'>
                            Responsable Administrativo
                          </span>
                        </div>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                          <span className='text-sm'>
                            Técnicos instaladores de gas acreditados
                          </span>
                        </div>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                          <span className='text-sm'>
                            Operarios de obra civil
                          </span>
                        </div>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                          <span className='text-sm'>Administrativos</span>
                        </div>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full'></div>
                          <span className='text-sm'>Técnicos-comerciales</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Equipos disponibles */}
                  <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
                    <CardHeader>
                      <CardTitle className='text-lg flex items-center gap-3'>
                        <Cog className='h-6 w-6 text-dibutano-orange' />
                        Equipos Disponibles
                      </CardTitle>
                    </CardHeader>
                    <CardContent className='space-y-3'>
                      <div className='space-y-2'>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Casetas instalación provisional de envasado para
                            suministro alternativo
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Stockage mínimo para reparaciones de centros de
                            almacenamiento
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Stockage mínimo para reparaciones de calderas
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Equipos de soldadura y máquinas para soldaduras de
                            polietileno
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Compresores para vaciado de GLP líquido
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Explosímetros, analizadores y manómetros
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Formación y Acreditaciones */}
                  <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
                    <CardHeader>
                      <CardTitle className='text-lg flex items-center gap-3'>
                        <HardHat className='h-6 w-6 text-dibutano-orange' />
                        Formación y Acreditaciones
                      </CardTitle>
                    </CardHeader>
                    <CardContent className='space-y-3'>
                      <div className='space-y-2'>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Instalador de gas IGA / IGB
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Instaladores térmicos en edificios
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Instaladores y mantenedores HVAC
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Instaladores Baja Tensión
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Certificación de polietileno tipo A SC4398
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Formación trabajos recintos confinados, atmósferas
                            explosivas
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Operador de plataformas y trabajos en altura
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Pasaporte de seguridad, Extinción de incendios
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Atención de emergencias DCPE
                          </span>
                        </div>
                        <div className='flex items-start gap-2'>
                          <div className='w-2 h-2 bg-dibutano-orange rounded-full mt-2'></div>
                          <span className='text-sm'>
                            Puesta en marcha y adecuación aparatos a gas
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* Certificaciones */}
            <div className='mt-20'>
              <div className='text-center mb-12'>
                <h4 className='text-xl md:text-2xl mb-4 text-gray-900'>
                  Certificaciones
                </h4>
                <p className='text-base text-gray-600 max-w-3xl mx-auto'>
                  Nuestro compromiso con la calidad está respaldado por
                  certificaciones reconocidas en el sector
                </p>
              </div>

              {/* 1/3 image, 2/3 text layout */}
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 items-center'>
                {/* Left Side - Certification Image (1/3) */}
                <div className='lg:col-span-1'>
                  <div className='relative group'>
                    {/* Background decoration */}
                    <div className='absolute -inset-4 bg-green-500/20 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300'></div>

                    {/* Main image container */}
                    <div className='relative bg-white p-4 rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2'>
                      <img
                        src={certificationStamp}
                        alt='Certificación Verde Dibutano'
                        className='w-full h-auto rounded-xl object-cover'
                      />

                      {/* Green certification badge */}
                      <div className='absolute -top-4 -right-4 bg-green-500 rounded-full p-3 shadow-lg'>
                        <CheckSquare className='h-6 w-6 text-white' />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Certification Content (2/3) */}
                <div className='lg:col-span-2 space-y-6'>
                  <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-green-50'>
                    <CardHeader className='pb-6'>
                      <CardTitle className='text-xl text-green-700 flex items-center gap-3'>
                        <CertifiedStamp className='h-6 w-6' />
                        CERTIFICACIONES DE CALIDAD
                      </CardTitle>
                    </CardHeader>
                    <CardContent className='space-y-4'>
                      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div className='space-y-3'>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Empresa instaladora EG-A · Reg. 39-102
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Instaladora térmica EI-A/B · Reg. 39-347
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Mantenedora térmica Em-A/B · Reg. 39-347
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Instaladora eléctrica BT · Reg. B 39-50446
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Acreditada construcción · Reg. REA 06/39/0003232
                            </span>
                          </div>
                        </div>
                        <div className='space-y-3'>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Certificación AENOR Calidad ISO 9001
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Certificación AENOR Medioambiente ISO 14001
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Certificación AENOR Seguridad y Salud ISO 45001
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                            <span className='text-sm'>
                              Certificada REPRO (C2012RCD01448) para tratamiento
                              de residuos peligrosos
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className='mt-4 p-4 bg-white rounded-lg border border-green-200'>
                        <p className='text-sm text-gray-700 leading-relaxed'>
                          <strong>Compromiso con la excelencia:</strong> Todas
                          nuestras certificaciones son renovadas anualmente y
                          sometidas a auditorías externas independientes.
                          Mantenemos los más altos estándares de calidad,
                          seguridad y responsabilidad medioambiental en todos
                          nuestros servicios y procesos operativos.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICIOS - Complete Service Overview */}
      <section className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-6 text-gray-900'>
              Nuestros Servicios
            </h2>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={DibutanoLogo}
                alt='Dibutano Logo'
                className='h-10 md:h-12 w-auto'
              />
            </div>
            <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
              Soluciones integrales en gas, energías renovables y servicios
              especializados con 20 años de experiencia
            </p>
          </div>

          {/* Productos */}
          <div id='productos' className='mb-20'>
            <div className='text-center mb-12'>
              <h3 className='text-2xl md:text-4xl mb-4 text-gray-900'>
                Productos
              </h3>
              <p className='text-base text-gray-600 max-w-2xl mx-auto'>
                Suministro y distribución de productos energéticos de máxima
                calidad
              </p>
            </div>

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
                    Servicios de mantenimiento en gas, electricidad y calderas
                    con soporte técnico especializado.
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

          {/* Servicios */}
          <div id='servicios' className='mb-20'>
            <div className='text-center mb-12'>
              <h3 className='text-2xl md:text-4xl mb-4 text-gray-900'>
                Servicios
              </h3>
              <p className='text-base text-gray-600 max-w-2xl mx-auto'>
                Servicios integrales de instalación, mantenimiento y reparación
              </p>
            </div>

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
                      <span className='text-sm'>
                        Seguimiento de inventarios
                      </span>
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
        </div>
      </section>

      {/* 4. PROYECTOS - Portfolio Preview */}
      <section className='py-16 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-6 text-gray-900'>
              Nuestros Proyectos
            </h2>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={DibutanoLogo}
                alt='Dibutano Logo'
                className='h-10 md:h-12 w-auto'
              />
            </div>
            <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
              Casos de éxito que demuestran nuestra experiencia y compromiso con
              la excelencia
            </p>
          </div>

          {/* Referencias - Featured Projects */}
          <div id='referencias' className='mb-20'>
            <div className='text-center mb-12'>
              <h3 className='text-2xl md:text-4xl mb-4 text-gray-900'>
                Referencias
              </h3>
              <p className='text-base text-gray-600 max-w-2xl mx-auto'>
                Proyectos destacados que reflejan nuestra capacidad técnica y
                profesional
              </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
              {/* Instalación depositio individual 2450 litros */}
              <div className='relative'>
                <div className='relative group'>
                  {/* Background decoration */}
                  <div className='absolute -inset-4 bg-dibutano-gradient rounded-2xl blur opacity-10 group-hover:opacity-30 transition-opacity duration-300'></div>

                  {/* Main image container */}
                  <div className='relative bg-white p-2 rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:-translate-y-2'>
                    <img
                      src={image_cea8769e86d60905091b488062863d17ea473cb2}
                      alt=' Instalación depositio individual 2450 litros'
                      className='w-full h-auto rounded-xl object-cover'
                    />

                    {/* Overlay with subtle branding */}
                    <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg'>
                      <div className='flex items-center gap-2'>
                        <span className='text-sm text-gray-600'>
                          Instalación depositio individual 2450 litros
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instalación Bocas de Carga depositos enterrados 115000 litros */}
              <div className='relative'>
                <div className='relative group'>
                  {/* Background decoration */}
                  <div className='absolute -inset-4 bg-dibutano-gradient rounded-2xl blur opacity-10 group-hover:opacity-30 transition-opacity duration-300'></div>

                  {/* Main image container */}
                  <div className='relative bg-white p-2 rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:-translate-y-2'>
                    <img
                      src={image_9dc0bd0ee3f1a3587d0fe359ff108bbe192e1702}
                      alt=' Instalación Bocas de Carga depositos enterrados 115000 litros'
                      className='w-full h-auto rounded-xl object-cover'
                    />

                    {/* Overlay with subtle branding */}
                    <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg'>
                      <div className='flex items-center gap-2'>
                        <span className='text-sm text-gray-600'>
                          Instalación Bocas de Carga depositos enterrados 115000
                          litros
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/*  Instalación fotovoltaica 10 kW */}
              <div className='relative'>
                <div className='relative group'>
                  {/* Background decoration */}
                  <div className='absolute -inset-4 bg-dibutano-gradient rounded-2xl blur opacity-10 group-hover:opacity-30 transition-opacity duration-300'></div>

                  {/* Main image container */}
                  <div className='relative bg-white p-2 rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:-translate-y-2'>
                    <img
                      src={image_a780a60945c68bf05a876f322310d554e3460990}
                      alt='Instalación fotovoltaica 10 kW'
                      className='w-full h-auto rounded-xl object-cover'
                    />

                    {/* Overlay with subtle branding */}
                    <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg'>
                      <div className='flex items-center gap-2'>
                        <span className='text-sm text-gray-600'>
                          Instalación fotovoltaica 10 kW
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to action for Portfolio */}
            <div className='mt-16 text-center'>
              <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-dibutano-gradient text-white p-8'>
                <CardContent className='text-center'>
                  <h4 className='text-2xl mb-4'>
                    ¿Quieres ver nuestros proyectos?
                  </h4>
                  <p className='text-lg opacity-90 mb-6'>
                    Descubre nuestro portfolio completo con más de 13 proyectos
                    realizados en los últimos años
                  </p>
                  <Button
                    size='lg'
                    className='bg-white text-dibutano-navy hover:bg-gray-100 text-base px-8 py-4 h-auto shadow-lg'
                    onClick={onGoToPortfolio}
                  >
                    Ver Portfolio Completo
                    <ArrowRight className='ml-2 h-5 w-5' />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Hidrógeno - Future Technology */}
          <div id='hidrogeno' className='mb-12'>
            <div className='text-center mb-12'>
              <h3 className='text-2xl md:text-4xl mb-4 text-gray-900'>
                Hidrógeno Verde
              </h3>
              <p className='text-base text-gray-600 max-w-2xl mx-auto'>
                Pioneros en la transición hacia el hidrógeno como energía del
                futuro
              </p>
            </div>

            <div className='relative'>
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
                          Formar parte activa de la transición energética
                          europea hacia el hidrógeno verde como vector
                          energético principal para la descarbonización
                          industrial.
                        </p>
                      </div>

                      <div className='flex gap-4'>
                        <Button
                          size='sm'
                          className='bg-green-500 text-white hover:bg-green-600'
                          onClick={onGoToPortfolio}
                        >
                          Ver Proyectos H2
                          <ExternalLink className='ml-2 h-4 w-4' />
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACTO - Contact Information */}
      <section id='contacto' className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-5xl mb-6 text-gray-900'>
              Contacto
            </h2>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={DibutanoLogo}
                alt='Dibutano Logo'
                className='h-10 md:h-12 w-auto'
              />
            </div>
            <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
              Estamos aquí para ayudarte. Contáctanos para cualquier consulta o
              proyecto
            </p>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16'>
            {/* Contact Information */}
            <div>
              <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
                <CardHeader className='pb-6'>
                  <CardTitle className='text-xl text-dibutano-navy flex items-center gap-3'>
                    <MapPin className='h-6 w-6' />
                    Información de Contacto
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className='space-y-6'>
                    <div className='space-y-4'>
                      <div className='flex items-center gap-3'>
                        <Phone className='h-5 w-5 text-dibutano-orange' />
                        <div>
                          <div className='text-sm text-gray-500'>Teléfono</div>
                          <div>942 221800</div>
                        </div>
                      </div>
                      <div className='flex items-center gap-3'>
                        <Mail className='h-5 w-5 text-dibutano-orange' />
                        <div>
                          <div className='text-sm text-gray-500'>Email</div>
                          <div>dibutano@dibutano.es</div>
                        </div>
                      </div>
                      <div className='flex items-start gap-3'>
                        <MapPin className='h-5 w-5 text-dibutano-orange mt-1' />
                        <div>
                          <div className='text-sm text-gray-500'>Dirección</div>
                          <div>
                            Avd. Santa Cruz 42 Nave 6<br />
                            39108 Azoños
                            <br />
                            Santa Cruz de Bezana
                            <br />
                            Cantabria
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className='border-t border-gray-200 pt-6'>
                      <h4 className='text-base text-gray-900 mb-3'>
                        Horarios de Atención
                      </h4>
                      <div className='space-y-2 text-sm text-gray-600'>
                        <div className='flex justify-between'>
                          <span>Lunes - Viernes:</span>
                          <span>8:00 - 18:00</span>
                        </div>
                        <div className='flex justify-between'>
                          <span>Sábados:</span>
                          <span>9:00 - 14:00</span>
                        </div>
                        <div className='flex justify-between'>
                          <span>Emergencias:</span>
                          <span>24/7</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'>
                <CardHeader className='pb-6'>
                  <CardTitle className='text-xl text-dibutano-navy'>
                    Envíanos un Mensaje
                  </CardTitle>
                  <CardDescription>
                    Te responderemos en un plazo máximo de 24 horas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className='space-y-4'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                      <div>
                        <label className='block text-sm text-gray-700 mb-2'>
                          Nombre *
                        </label>
                        <input
                          type='text'
                          required
                          className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dibutano-orange focus:border-dibutano-orange'
                          placeholder='Tu nombre'
                        />
                      </div>
                      <div>
                        <label className='block text-sm text-gray-700 mb-2'>
                          Teléfono
                        </label>
                        <input
                          type='tel'
                          className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dibutano-orange focus:border-dibutano-orange'
                          placeholder='Tu teléfono'
                        />
                      </div>
                    </div>
                    <div>
                      <label className='block text-sm text-gray-700 mb-2'>
                        Email *
                      </label>
                      <input
                        type='email'
                        required
                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dibutano-orange focus:border-dibutano-orange'
                        placeholder='tu@email.com'
                      />
                    </div>
                    <div>
                      <label className='block text-sm text-gray-700 mb-2'>
                        Asunto
                      </label>
                      <select className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dibutano-orange focus:border-dibutano-orange'>
                        <option>Consulta General</option>
                        <option>Solicitud de Presupuesto</option>
                        <option>Servicio Técnico</option>
                        <option>Emergencia</option>
                        <option>Otros</option>
                      </select>
                    </div>
                    <div>
                      <label className='block text-sm text-gray-700 mb-2'>
                        Mensaje *
                      </label>
                      <textarea
                        required
                        rows={4}
                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dibutano-orange focus:border-dibutano-orange resize-vertical'
                        placeholder='Describe tu consulta o proyecto...'
                      ></textarea>
                    </div>
                    <div className='flex items-center gap-2'>
                      <input
                        type='checkbox'
                        id='privacy'
                        required
                        className='rounded border-gray-300 text-dibutano-orange focus:ring-dibutano-orange'
                      />
                      <label
                        htmlFor='privacy'
                        className='text-sm text-gray-600'
                      >
                        Acepto la política de privacidad y el tratamiento de mis
                        datos *
                      </label>
                    </div>
                    <Button
                      type='submit'
                      size='lg'
                      className='w-full bg-dibutano-gradient text-white hover:opacity-90 text-base py-3 h-auto shadow-lg'
                    >
                      Enviar Mensaje
                      <ArrowRight className='ml-2 h-5 w-5' />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Company Stats */}
          <div className='mt-16 pt-16 border-t border-gray-200'>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
              <div>
                <div className='text-3xl text-dibutano-navy mb-2'>20+</div>
                <div className='text-sm text-gray-600'>Años de Experiencia</div>
              </div>
              <div>
                <div className='text-3xl text-dibutano-navy mb-2'>300K+</div>
                <div className='text-sm text-gray-600'>
                  Clientes Satisfechos
                </div>
              </div>
              <div>
                <div className='text-3xl text-dibutano-navy mb-2'>5M+</div>
                <div className='text-sm text-gray-600'>
                  Botellas Distribuidas
                </div>
              </div>
              <div>
                <div className='text-3xl text-dibutano-navy mb-2'>24/7</div>
                <div className='text-sm text-gray-600'>
                  Servicio de Emergencias
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
