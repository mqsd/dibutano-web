import {
  ArrowLeft,
  Users,
  UserCheck,
  Cog,
  HardHat,
  CheckSquare,
  Award,
  Lightbulb,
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
import { CertifiedStamp } from '../components/CertifiedStamp';
import DibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';
import certificationStamp from 'figma:asset/a5b4bf7ce494e3a28f633b0e807530d3e1f513c0.png';

export function EquipoPage() {
  return (
    <div className='min-h-screen bg-white'>
      <Navigation />

      {/* Header Summary */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col lg:flex-row items-center justify-between gap-8'>
            <div className='text-center lg:text-left'>
              <div className='flex items-center justify-center lg:justify-start gap-4 mb-6'>
                <Users className='h-8 w-8 md:h-10 md:w-10' />
                <h1 className='text-3xl md:text-4xl lg:text-5xl'>
                  Nuestro Equipo
                </h1>
              </div>
              <p className='text-xl opacity-90 max-w-2xl'>
                Profesionales comprometidos con la excelencia y la innovación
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
          {/* Team Overview Cards */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-16'>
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
          <div className='mb-16'>
            <div className='text-center mb-12'>
              <h2 className='text-xl md:text-2xl mb-4 text-gray-900'>
                Medios Propios
              </h2>
              <p className='text-base text-gray-600 max-w-3xl mx-auto'>
                Conoce en detalle nuestros recursos humanos, equipamiento
                técnico y formación especializada
              </p>
            </div>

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
                        Directora Comercial con prolongada gestión servicios de
                        gas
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
                      <span className='text-sm'>Operarios de obra civil</span>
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
                      <span className='text-sm'>Instaladores Baja Tensión</span>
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

          {/* Certificaciones */}
          <div className='mt-20'>
            <div className='text-center mb-12'>
              <h2 className='text-xl md:text-2xl mb-4 text-gray-900'>
                Certificaciones
              </h2>
              <p className='text-base text-gray-600 max-w-3xl mx-auto'>
                Nuestro compromiso con la calidad está respaldado por
                certificaciones reconocidas en el sector
              </p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 items-center'>
              <div className='lg:col-span-1'>
                <div className='relative group'>
                  <div className='absolute -inset-4 bg-green-500/20 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300'></div>
                  <div className='relative bg-white p-4 rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2'>
                    <img
                      src={certificationStamp}
                      alt='Certificación Verde Dibutano'
                      className='w-full h-auto rounded-xl object-cover'
                    />
                    <div className='absolute -top-4 -right-4 bg-green-500 rounded-full p-3 shadow-lg'>
                      <CheckSquare className='h-6 w-6 text-white' />
                    </div>
                  </div>
                </div>
              </div>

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
      </main>

      <Footer />
    </div>
  );
}
