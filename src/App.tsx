// src/App.tsx
import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Quotes from "./pages/Quotes";
import TruckingQuote from "./pages/TruckingQuote";
import WorkersCompQuote from "./pages/WorkersCompQuote";
import GeneralLiabilityQuote from "./pages/GeneralLiabilityQuote";
import AutoInsuranceQuote from "./pages/AutoInsuranceQuote";
import InsuranceBondQuote from "./pages/InsuranceBondQuote";
import Services from "./pages/Services";
import Insurance from "./pages/Insurance";
import About from "./pages/About";
import Contact from "./pages/Contact";
import WhatsappChat from "./components/WhatsappChat";

// Services Dropdown Pages
import MakePayment from "./pages/MakePayment";
import ProofOfInsurance from "./pages/ProofOfInsurance";
import FreeConsultation from "./pages/FreeConsultation";

// About Dropdown Pages
import ReferFriend from "./pages/ReferFriend";
import InsuranceCarriers from "./pages/InsuranceCarriers";
import AgencyGallery from "./pages/AgencyGallery";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import AccessibilityStatement from "./pages/AccessibilityStatement";

// A custom component that listens for route changes and scrolls to the top
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            {/* Core Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/quotes" element={<Quotes />} />
            <Route
              path="/trucking-insurance-quote"
              element={<TruckingQuote />}
            />
            <Route
              path="/workers-compensation-quote"
              element={<WorkersCompQuote />}
            />
            <Route
              path="/general-liability-insurance-quote"
              element={<GeneralLiabilityQuote />}
            />
            <Route
              path="/auto-insurance-quote"
              element={<AutoInsuranceQuote />}
            />
            <Route
              path="/insurance-bond-quote"
              element={<InsuranceBondQuote />}
            />
            <Route path="/services" element={<Services />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Services Dropdown Pages */}
            <Route path="/make-payment" element={<MakePayment />} />
            <Route path="/proof-of-insurance" element={<ProofOfInsurance />} />
            <Route path="/free-consultation" element={<FreeConsultation />} />

            {/* About Dropdown Pages */}
            <Route path="/refer-friend" element={<ReferFriend />} />
            <Route path="/insurance-carriers" element={<InsuranceCarriers />} />
            <Route path="/agency-gallery" element={<AgencyGallery />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsConditions />} />
            <Route
              path="/accessibility-statement"
              element={<AccessibilityStatement />}
            />
          </Routes>
        </main>
        <Footer />
        <WhatsappChat /> {/* Floating WhatsApp button */}
      </div>
    </Router>
  );
}

export default App;
