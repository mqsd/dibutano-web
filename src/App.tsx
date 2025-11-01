import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { RestructuredHomePage } from './components/RestructuredHomePage';
import { PortfolioPage } from './components/PortfolioPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { Footer } from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'portfolio' | 'privacy'>('home');

  const goToPortfolio = () => setCurrentPage('portfolio');
  const goToHome = () => setCurrentPage('home');
  const goToPrivacy = () => setCurrentPage('privacy');

  return (
    <div className="min-h-screen bg-white">
      {currentPage === 'home' && (
        <>
          <Navigation 
            onGoToHome={goToHome}
            onGoToPortfolio={goToPortfolio}
          />
          <RestructuredHomePage onGoToPortfolio={goToPortfolio} />
          <Footer onPrivacyClick={goToPrivacy} />
        </>
      )}
      
      {currentPage === 'portfolio' && (
        <div className="min-h-screen flex flex-col">
          <div className="flex-1">
            <PortfolioPage onGoBack={goToHome} />
          </div>
          <Footer onPrivacyClick={goToPrivacy} />
        </div>
      )}
      
      {currentPage === 'privacy' && (
        <PrivacyPolicyPage 
          onGoBack={goToHome} 
          onPrivacyClick={goToPrivacy}
          onGoToPortfolio={goToPortfolio}
        />
      )}
    </div>
  );
}