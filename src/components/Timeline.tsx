import {
  Calendar,
  Building2,
  Award,
  Users,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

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
    title: 'Colaborador oficial Repsol Butano SA',
    description:
      'Colaborador oficial para la distribución de gas envasado con Repsol Butano SA',
    type: 'hito',
    logo: 'REPSOL',
  },
  {
    year: '2007',
    title: 'Primer contrato de  Servicio Gas Repsol en la zona Santander',
    description:
      'Primer contrato como Servicio Gas Repsol para la instalación y mantenimiento tanto de gas propano canalizado como granel en la zona de Santander',
    type: 'hito',
    logo: 'REPSOLGAS',
  },
  {
    year: '2011',
    title: 'Ampliación del contrato en la  zona oriental de Cantabria',
    description:
      'Ampliación del contrato como mantenedor/ instalador oficial de Repsol tanto de gas propano canalizado como granel en la zona oriental de Cantabria',
    type: 'hito',
    logo: 'REPSOLGAS',
  },
  {
    year: '2017',
    title: 'Cambio de domicilio social en Santander a pabellón mas espacioso',
    description: 'Reubicación estratégica',
    type: 'ubicacion',
  },
  {
    year: '2018',
    title: 'Contrato con Nortegas',
    description:
      'Contrato instalación y mantenimiento de gas propano canalizado con Nortegas en toda Cantabria',
    type: 'hito',
  },
  {
    year: '2021',
    title: 'Homologación instalaciones fotovoltaicas',
    description:
      'homologación en instalador y mantenedor de instalaciones eléctricas fotovoltaicas de la mano de Solar 360',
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
    year: '2022',
    title: 'Ampliación de clientes de Repsol electricidad y gas',
    description:
      'Ampliación de la cartera con la atención de clientes de Repsol electricidad y gas con contrato de mantenimiento de gas natural',
    type: 'hito',
    logo: 'clientes',
  },
  {
    year: '2023',
    title: 'Cambio de domicilio social a pabellón con atención al público',
    description: 'Nueva ubicación estratégica',
    type: 'ubicacion',
  },
  {
    year: '2024',
    title: 'Apertura oficina en Maliaño',
    description:
      'Apertura oficina en Maliaño de atención al cliente para la contratación y atención al cliente de Luz y Gas Repsol',
    type: 'ubicacion',
  },
  {
    year: '2024',
    title: 'Contrato de instalación para toda Cantabria',
    description:
      'Contrato de instalación y mantenimiento para toda Cantabria con Repsol en instalaciones de granel propano',
    type: 'hito',
    logo: 'REPSOL',
  },
  {
    year: '2026',
    title: 'Prevista Apertura oficina nueva Castro Urdiales',
    description: 'Próxima expansión',
    type: 'ubicacion',
  },
  {
    year: '2026',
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

const getTypeLabel = (type: string) => {
  switch (type) {
    case 'cambio':
      return 'Cambios societarios';
    case 'hito':
      return 'Hitos Contractuales';
    case 'ubicacion':
      return 'Nuevas ubicaciones';
    default:
      return type;
  }
};

interface TimelineProps {
  isExpanded: boolean;
  onToggle: () => void;
}

export function Timeline({ isExpanded, onToggle }: TimelineProps) {
  const visibleEvents = isExpanded
    ? timelineEvents
    : timelineEvents.slice(0, 5);

  return (
    <section className='py-16 px-4'>
      <div className='max-w-7xl mx-auto'>
        {/* Legend */}
        <div className='flex flex-wrap justify-center gap-6 mb-12'>
          <Badge variant='secondary' className='flex items-center gap-2'>
            <div className='w-3 h-3 rounded-full bg-green-500'></div>
            Cambios societarios
          </Badge>
          <Badge variant='secondary' className='flex items-center gap-2'>
            <div className='w-3 h-3 rounded-full bg-red-500'></div>
            Hitos Contractuales
          </Badge>
          <Badge variant='secondary' className='flex items-center gap-2'>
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
                height: isExpanded ? 'calc(100% - 2rem)' : 'calc(100% - 4rem)',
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
          {!isExpanded && (
            <div className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent pointer-events-none'></div>
          )}
        </div>

        {/* Expand/Collapse Button - positioned below the gradient */}
        <div className='flex justify-center mt-12 relative z-20'>
          <Button
            onClick={onToggle}
            className='bg-dibutano-orange hover:bg-dibutano-orange/90 text-white px-8 py-3 text-base shadow-lg border-0'
            size='lg'
          >
            {isExpanded ? (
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
      </div>
    </section>
  );
}
