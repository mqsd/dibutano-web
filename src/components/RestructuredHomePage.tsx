import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Factory, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import DibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';
import DibutanoOffice from 'figma:asset/555b66268b29611e3eb7d14cfa0a6b1a1ee8b6a6.png';

export function RestructuredHomePage() {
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
                <Link to='/historia'>
                  <Button
                    size='lg'
                    className='bg-white text-dibutano-navy hover:bg-gray-100 text-base px-8 py-4 h-auto shadow-lg'
                  >
                    Descubre Nuestra Historia
                    <ArrowRight className='ml-2 h-5 w-5' />
                  </Button>
                </Link>
                <Link to='/productos'>
                  <Button
                    size='lg'
                    className='bg-white text-dibutano-navy hover:bg-gray-100 text-base px-8 py-4 h-auto shadow-lg'
                  >
                    Ver Servicios
                  </Button>
                </Link>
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
          <Link
            to='/historia'
            className='text-white/70 hover:text-white transition-colors'
          >
            <ChevronDown className='h-8 w-8' />
          </Link>
        </div>
      </section>
    </div>
  );
}
