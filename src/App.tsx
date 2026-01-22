import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { RequestProposal } from './pages/RequestProposal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';

const Layout = () => {
  const location = useLocation();
  const isRequestPage = location.pathname === '/request';

  return (
    <div className={`min-h-screen bg-background text-foreground dark:bg-primary dark:text-primary-foreground font-sans selection:bg-secondary selection:text-black flex flex-col ${isRequestPage ? 'h-screen overflow-hidden' : ''}`}>
      <Header /> 
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/request" element={<RequestProposal />} />
        </Routes>
      </main>
      
      {!isRequestPage && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
