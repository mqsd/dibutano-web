import { ArrowLeft, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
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
import DibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';

export function ContactoPage() {
  return (
    <div className='min-h-screen bg-white'>
      <Navigation />

      {/* Header Summary */}
      <section className='bg-dibutano-gradient text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col lg:flex-row items-center justify-between gap-8'>
            <div className='text-center lg:text-left'>
              <div className='flex items-center justify-center lg:justify-start gap-4 mb-6'>
                <MapPin className='h-8 w-8 md:h-10 md:w-10' />
                <h1 className='text-3xl md:text-4xl lg:text-5xl'>Contacto</h1>
              </div>
              <p className='text-xl opacity-90 max-w-2xl'>
                Estamos aquí para ayudarte. Contáctanos para cualquier consulta
                o proyecto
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
      </main>

      <Footer />
    </div>
  );
}
