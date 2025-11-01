import {
  ArrowLeft,
  ExternalLink,
  Star,
  Shield,
  Award,
  Lightbulb,
  CheckCircle,
  Calendar,
  MapPin,
  Users,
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
import { CertifiedStamp } from './CertifiedStamp';
import dibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';

// Example detail page for Referencias (Portfolio)
export function ReferenciasDetailPage() {
  const projects = [
    {
      id: 1,
      title: 'Instalación Industrial Compleja',
      client: 'Empresa Manufacturas SA',
      year: '2023',
      category: 'Industrial',
      description:
        'Instalación completa de sistema de gas propano para planta industrial de 5.000m²',
      status: 'Completado',
      image: '/placeholder-project-1.jpg',
    },
    {
      id: 2,
      title: 'Complejo Residencial Los Pinos',
      client: 'Inmobiliaria Norte',
      year: '2022',
      category: 'Residencial',
      description:
        'Red de gas natural para 120 viviendas con instalaciones individuales',
      status: 'Completado',
      image: '/placeholder-project-2.jpg',
    },
    {
      id: 3,
      title: 'Centro Comercial Bahía',
      client: 'Centros Comerciales SA',
      year: '2024',
      category: 'Comercial',
      description:
        'Sistema de calefacción por gas para 15.000m² de superficie comercial',
      status: 'En progreso',
      image: '/placeholder-project-3.jpg',
    },
  ];

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center gap-4 mb-6'>
            <Button variant='ghost' className='text-white hover:bg-white/20'>
              <ArrowLeft className='h-5 w-5 mr-2' />
              Volver al inicio
            </Button>
          </div>

          <div className='text-center'>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-12 md:h-14 w-auto'
              />
            </div>
            <h1 className='text-3xl md:text-5xl mb-6'>
              Portfolio de Referencias
            </h1>
            <p className='text-lg md:text-xl opacity-90 max-w-3xl mx-auto'>
              Más de 20 años de experiencia se reflejan en nuestros proyectos
              ejecutados. Conoce nuestros casos de éxito más destacados.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className='py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Stats Overview */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-16'>
            <Card className='text-center border-0 shadow-lg'>
              <CardContent className='p-6'>
                <div className='text-2xl text-dibutano-orange mb-2'>150+</div>
                <div className='text-sm text-gray-600'>
                  Proyectos Completados
                </div>
              </CardContent>
            </Card>
            <Card className='text-center border-0 shadow-lg'>
              <CardContent className='p-6'>
                <div className='text-2xl text-dibutano-orange mb-2'>1000+</div>
                <div className='text-sm text-gray-600'>
                  Depósitos Instalados
                </div>
              </CardContent>
            </Card>
            <Card className='text-center border-0 shadow-lg'>
              <CardContent className='p-6'>
                <div className='text-2xl text-dibutano-orange mb-2'>5000+</div>
                <div className='text-sm text-gray-600'>Instalaciones</div>
              </CardContent>
            </Card>
            <Card className='text-center border-0 shadow-lg'>
              <CardContent className='p-6'>
                <div className='text-2xl text-dibutano-orange mb-2'>100%</div>
                <div className='text-sm text-gray-600'>Satisfacción</div>
              </CardContent>
            </Card>
          </div>

          {/* Projects List */}
          <div className='space-y-8'>
            {projects.map((project) => (
              <Card
                key={project.id}
                className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'
              >
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 p-6'>
                  <div className='lg:col-span-2'>
                    <div className='flex items-start justify-between mb-4'>
                      <div>
                        <h3 className='text-xl mb-2'>{project.title}</h3>
                        <p className='text-gray-600 mb-3'>
                          {project.description}
                        </p>
                      </div>
                      <Badge
                        variant={
                          project.status === 'Completado'
                            ? 'default'
                            : 'secondary'
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>

                    <div className='flex flex-wrap gap-4 text-sm text-gray-500'>
                      <div className='flex items-center gap-1'>
                        <Users className='h-4 w-4' />
                        {project.client}
                      </div>
                      <div className='flex items-center gap-1'>
                        <Calendar className='h-4 w-4' />
                        {project.year}
                      </div>
                      <div className='flex items-center gap-1'>
                        <Star className='h-4 w-4' />
                        {project.category}
                      </div>
                    </div>
                  </div>

                  <div className='flex items-center justify-center bg-gray-100 rounded-lg p-8'>
                    <div className='text-center'>
                      <MapPin className='h-12 w-12 text-dibutano-orange mx-auto mb-2' />
                      <p className='text-sm text-gray-500'>
                        Imagen del proyecto
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Example detail page for Certificaciones
export function CertificacionesDetailPage() {
  const certifications = [
    {
      title: 'Instalador Autorizado de Gas',
      entity: 'Gobierno de Cantabria',
      code: 'IG-001-2024',
      validUntil: '2026',
      scope: 'Instalaciones de gas natural y GLP',
    },
    {
      title: 'Empresa de Servicios Energéticos',
      entity: 'IDAE',
      code: 'ESE-4567',
      validUntil: '2025',
      scope: 'Auditorías energéticas y eficiencia',
    },
    {
      title: 'Mantenedor Autorizado Repsol',
      entity: 'Repsol Butano SA',
      code: 'MANT-CANT-01',
      validUntil: '2025',
      scope: 'Mantenimiento y reparación de instalaciones',
    },
  ];

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center gap-4 mb-6'>
            <Button variant='ghost' className='text-white hover:bg-white/20'>
              <ArrowLeft className='h-5 w-5 mr-2' />
              Volver al inicio
            </Button>
          </div>

          <div className='text-center'>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-12 md:h-14 w-auto'
              />
            </div>
            <h1 className='text-3xl md:text-5xl mb-6'>
              Certificaciones y Acreditaciones
            </h1>
            <p className='text-lg md:text-xl opacity-90 max-w-3xl mx-auto'>
              Cumplimos con los más altos estándares de calidad y seguridad del
              sector energético
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Content */}
      <section className='py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Featured Certification */}
          <div className='text-center mb-16'>
            <div className='flex justify-center mb-8'>
              <CertifiedStamp />
            </div>
            <h2 className='text-2xl md:text-4xl mb-4'>Empresa Certificada</h2>
            <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
              Nuestras certificaciones avalan nuestra experiencia y compromiso
              con la calidad, garantizando servicios seguros y profesionales.
            </p>
          </div>

          {/* Certifications Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16'>
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className='border-0 shadow-xl hover:shadow-2xl transition-all duration-300'
              >
                <CardHeader className='text-center'>
                  <div className='w-16 h-16 bg-dibutano-gradient rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Shield className='h-8 w-8 text-white' />
                  </div>
                  <CardTitle className='text-lg'>{cert.title}</CardTitle>
                  <CardDescription>{cert.entity}</CardDescription>
                </CardHeader>
                <CardContent className='space-y-3'>
                  <div className='text-center'>
                    <Badge variant='outline' className='mb-2'>
                      Código: {cert.code}
                    </Badge>
                  </div>
                  <p className='text-sm text-gray-600 text-center'>
                    {cert.scope}
                  </p>
                  <div className='text-center'>
                    <span className='text-sm text-green-600'>
                      Válido hasta: {cert.validUntil}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Information */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
            <Card className='border-0 shadow-xl'>
              <CardHeader>
                <CardTitle className='flex items-center gap-3'>
                  <Award className='h-6 w-6 text-dibutano-orange' />
                  Compromiso con la Calidad
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='flex items-start gap-3'>
                  <CheckCircle className='h-5 w-5 text-green-500 mt-1' />
                  <div>
                    <p className='text-sm'>
                      Renovación continua de certificaciones y formación del
                      personal técnico
                    </p>
                  </div>
                </div>
                <div className='flex items-start gap-3'>
                  <CheckCircle className='h-5 w-5 text-green-500 mt-1' />
                  <div>
                    <p className='text-sm'>
                      Cumplimiento estricto de normativas de seguridad vigentes
                    </p>
                  </div>
                </div>
                <div className='flex items-start gap-3'>
                  <CheckCircle className='h-5 w-5 text-green-500 mt-1' />
                  <div>
                    <p className='text-sm'>
                      Auditorías periódicas por entidades certificadoras
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className='border-0 shadow-xl'>
              <CardHeader>
                <CardTitle className='flex items-center gap-3'>
                  <Lightbulb className='h-6 w-6 text-dibutano-orange' />
                  Innovación Continua
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='flex items-start gap-3'>
                  <CheckCircle className='h-5 w-5 text-green-500 mt-1' />
                  <div>
                    <p className='text-sm'>
                      Incorporación de nuevas tecnologías y metodologías
                    </p>
                  </div>
                </div>
                <div className='flex items-start gap-3'>
                  <CheckCircle className='h-5 w-5 text-green-500 mt-1' />
                  <div>
                    <p className='text-sm'>
                      Inversión en I+D para soluciones energéticas sostenibles
                    </p>
                  </div>
                </div>
                <div className='flex items-start gap-3'>
                  <CheckCircle className='h-5 w-5 text-green-500 mt-1' />
                  <div>
                    <p className='text-sm'>
                      Preparación para tecnologías emergentes como el hidrógeno
                      verde
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

// Example detail page for Hidrógeno
export function HidrogenoDetailPage() {
  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <section className='bg-gradient-to-br from-green-600 to-green-500 text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center gap-4 mb-6'>
            <Button variant='ghost' className='text-white hover:bg-white/20'>
              <ArrowLeft className='h-5 w-5 mr-2' />
              Volver al inicio
            </Button>
          </div>

          <div className='text-center'>
            <div className='flex items-center justify-center mb-6'>
              <img
                src={dibutanoLogo}
                alt='Dibutano Logo'
                className='h-12 md:h-14 w-auto'
              />
            </div>
            <h1 className='text-3xl md:text-5xl mb-6'>diHIDRÓGENO</h1>
            <p className='text-lg md:text-xl opacity-90 max-w-3xl mx-auto'>
              Nuestra nueva marca dedicada al hidrógeno verde. El futuro de la
              energía limpia y sostenible.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className='py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Coming Soon Notice */}
          <div className='text-center mb-16'>
            <div className='bg-white rounded-2xl p-12 shadow-xl'>
              <div className='w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6'>
                <Lightbulb className='h-12 w-12 text-white' />
              </div>
              <h2 className='text-2xl md:text-4xl mb-6'>
                Próximamente en 2025
              </h2>
              <p className='text-lg text-gray-600 max-w-3xl mx-auto mb-8'>
                Estamos trabajando en el desarrollo de nuestra nueva línea de
                productos y servicios relacionados con el hidrógeno verde. Una
                apuesta decidida por el futuro energético sostenible.
              </p>
              <Badge variant='secondary' className='px-4 py-2 text-base'>
                En Desarrollo
              </Badge>
            </div>
          </div>

          {/* Future Services Preview */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <Card className='border-0 shadow-xl text-center'>
              <CardHeader>
                <div className='w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Lightbulb className='h-8 w-8 text-white' />
                </div>
                <CardTitle className='text-lg'>Producción</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-gray-600'>
                  Sistemas de producción de hidrógeno verde mediante
                  electrólisis
                </p>
              </CardContent>
            </Card>

            <Card className='border-0 shadow-xl text-center'>
              <CardHeader>
                <div className='w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Shield className='h-8 w-8 text-white' />
                </div>
                <CardTitle className='text-lg'>Almacenamiento</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-gray-600'>
                  Soluciones seguras de almacenamiento y gestión de hidrógeno
                </p>
              </CardContent>
            </Card>

            <Card className='border-0 shadow-xl text-center'>
              <CardHeader>
                <div className='w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Award className='h-8 w-8 text-white' />
                </div>
                <CardTitle className='text-lg'>Consultoría</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-gray-600'>
                  Asesoramiento en la transición hacia tecnologías de hidrógeno
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
