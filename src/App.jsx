import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';
import WhatsAppButton from './components/WhatsAppButton';
import { ModalProvider } from './context/ModalContext';

import Home from './pages/Home';
import ClassicalHathaYoga from './pages/ClassicalHathaYoga';
import AboutInstructor from './pages/AboutInstructor';
import BenefitsFaq from './pages/BenefitsFaq';

function App() {
  return (
    <ModalProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Home />
          <ClassicalHathaYoga />
          <AboutInstructor />
          <BenefitsFaq />
        </main>
        <Footer />
        <RegistrationModal />
        <WhatsAppButton />
      </div>
    </ModalProvider>
  );
}

export default App;
