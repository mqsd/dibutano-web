import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import DibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';

interface NavigationProps {
  onGoToHome?: () => void;
  onGoToPortfolio?: () => void;
}

export function Navigation({ onGoToHome, onGoToPortfolio }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (onGoToHome) {
      onGoToHome();
      // Small delay to ensure we're on the home page before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const handlePortfolioClick = () => {
    if (onGoToPortfolio) {
      onGoToPortfolio();
    }
    setIsMobileMenuOpen(false);
  };

  const handleHomeClick = () => {
    if (onGoToHome) {
      onGoToHome();
    }
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    {
      label: 'Inicio',
      onClick: handleHomeClick,
      type: 'link',
    },
    {
      label: 'Nosotros',
      type: 'dropdown',
      items: [
        { label: 'Historia', onClick: () => scrollToSection('historia') },
        {
          label: 'Visión & Misión',
          onClick: () => scrollToSection('vision-mision'),
        },
        { label: 'Equipo', onClick: () => scrollToSection('equipo') },
      ],
    },
    {
      label: 'Servicios',
      type: 'dropdown',
      items: [
        { label: 'Productos', onClick: () => scrollToSection('productos') },
        { label: 'Servicios', onClick: () => scrollToSection('servicios') },
        {
          label: 'Servicios Especializados',
          onClick: () => scrollToSection('servicios-especializados'),
        },
      ],
    },
    {
      label: 'Proyectos',
      type: 'dropdown',
      items: [
        { label: 'Referencias', onClick: handlePortfolioClick },
        { label: 'Hidrógeno', onClick: () => scrollToSection('hidrogeno') },
      ],
    },
    {
      label: 'Contacto',
      onClick: () => scrollToSection('contacto'),
      type: 'link',
    },
  ];

  return (
    <nav className='bg-white shadow-lg fixed top-0 left-0 right-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo */}
          <div
            className='flex-shrink-0 cursor-pointer'
            onClick={handleHomeClick}
          >
            <img className='h-10 w-auto' src={DibutanoLogo} alt='Dibutano' />
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:block'>
            <div className='ml-10 flex items-baseline space-x-8'>
              {menuItems.map((item) => {
                if (item.type === 'dropdown') {
                  return (
                    <DropdownMenu key={item.label}>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant='ghost'
                          className='text-gray-700 hover:text-dibutano-orange px-3 py-2 text-sm font-medium flex items-center gap-1'
                        >
                          {item.label}
                          <ChevronDown className='h-4 w-4' />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align='start'>
                        {item.items?.map((subItem) => (
                          <DropdownMenuItem
                            key={subItem.label}
                            onClick={subItem.onClick}
                            className='cursor-pointer'
                          >
                            {subItem.label}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else {
                  return (
                    <Button
                      key={item.label}
                      variant='ghost'
                      onClick={item.onClick}
                      className='text-gray-700 hover:text-dibutano-orange px-3 py-2 text-sm font-medium'
                    >
                      {item.label}
                    </Button>
                  );
                }
              })}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className='md:hidden'>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className='h-6 w-6' />
              ) : (
                <Menu className='h-6 w-6' />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className='md:hidden'>
            <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t'>
              {menuItems.map((item) => {
                if (item.type === 'dropdown') {
                  return (
                    <div key={item.label} className='space-y-1'>
                      <div className='text-gray-900 px-3 py-2 text-sm font-medium border-b'>
                        {item.label}
                      </div>
                      {item.items?.map((subItem) => (
                        <Button
                          key={subItem.label}
                          variant='ghost'
                          onClick={subItem.onClick}
                          className='text-gray-700 hover:text-dibutano-orange block px-6 py-2 text-sm w-full text-left justify-start'
                        >
                          {subItem.label}
                        </Button>
                      ))}
                    </div>
                  );
                } else {
                  return (
                    <Button
                      key={item.label}
                      variant='ghost'
                      onClick={item.onClick}
                      className='text-gray-700 hover:text-dibutano-orange block px-3 py-2 text-sm w-full text-left justify-start'
                    >
                      {item.label}
                    </Button>
                  );
                }
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
