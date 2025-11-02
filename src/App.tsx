import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { RestructuredHomePage } from './components/RestructuredHomePage';
import { PortfolioPage } from './components/PortfolioPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { Footer } from './components/Footer';
import { HistoriaPage } from './pages/HistoriaPage';
import { VisionMisionPage } from './pages/VisionMisionPage';
import { EquipoPage } from './pages/EquipoPage';
import { ProductosPage } from './pages/ProductosPage';
import { ServiciosPage } from './pages/ServiciosPage';
import { HidrogenoPage } from './pages/HidrogenoPage';
import { ContactoPage } from './pages/ContactoPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path='/'
          element={
            <>
              <Navigation />
              <RestructuredHomePage />
              <Footer />
            </>
          }
        />
        <Route path='/historia' element={<HistoriaPage />} />
        <Route path='/vision-mision' element={<VisionMisionPage />} />
        <Route path='/equipo' element={<EquipoPage />} />
        <Route path='/productos' element={<ProductosPage />} />
        <Route path='/servicios' element={<ServiciosPage />} />
        <Route path='/hidrogeno' element={<HidrogenoPage />} />
        <Route path='/contacto' element={<ContactoPage />} />
        <Route
          path='/portfolio'
          element={
            <div className='min-h-screen flex flex-col'>
              <div className='flex-1'>
                <PortfolioPage />
              </div>
              <Footer />
            </div>
          }
        />
        <Route
          path='/privacy'
          element={
            <PrivacyPolicyPage
              onGoBack={() => (window.location.href = '/')}
              onPrivacyClick={() => {}}
              onGoToPortfolio={() => (window.location.href = '/portfolio')}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
