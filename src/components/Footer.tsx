import iqnetLogo from 'figma:asset/19f69f4d8971d44c4ed8111ff49f21a26223c474.png';
import DibutanoLogo from 'figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png';

interface FooterProps {
  onPrivacyClick?: () => void;
}

export function Footer({ onPrivacyClick }: FooterProps) {
  return (
    <footer className='bg-dibutano-navy text-white py-8'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Main footer content */}
        <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
          {/* Left side - Copyright */}
          <div className='flex items-center gap-4'>
            <img
              src={DibutanoLogo}
              alt='Dibutano Logo'
              className='h-8 w-auto'
            />
            <div className='text-sm text-white/80'>
              © {new Date().getFullYear()} Copyright Dibutano. Todos los
              derechos reservados.
            </div>
          </div>

          {/* Center - IQNET Logo */}
          <div className='flex items-center'>
            <img
              src={iqnetLogo}
              alt='IQNET Recognized Certification'
              className='h-16 w-16'
            />
          </div>

          {/* Right side - Privacy Policy */}
          <div>
            <button
              onClick={onPrivacyClick}
              className='text-sm text-white/80 hover:text-white transition-colors duration-200 underline hover:no-underline'
            >
              Política de privacidad
            </button>
          </div>
        </div>

        {/* Bottom border */}
        <div className='mt-6 pt-6 border-t border-white/20 text-center'>
          <p className='text-xs text-white/60'>
            Dibutano - 20 años en permanente evolución
          </p>
        </div>
      </div>
    </footer>
  );
}
