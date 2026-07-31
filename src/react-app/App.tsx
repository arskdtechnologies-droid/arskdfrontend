import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import AboutPage from "@/react-app/pages/About";
import ServicesPage from "@/react-app/pages/Services";
import IndustriesPage from "@/react-app/pages/Industries";
import ProductsPage from "@/react-app/pages/Products";
import PortfolioPage from "@/react-app/pages/Portfolio";
import CareersPage from "@/react-app/pages/Careers";
import BlogPage from "@/react-app/pages/Blog";
import ContactPage from "@/react-app/pages/Contact";
import AdminPage from "@/react-app/pages/Admin";
import LegalPage from "@/react-app/pages/Legal";
import NotFoundPage from "@/react-app/pages/NotFound";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/*" element={<ServicesPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/*" element={<ProductsPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/*" element={<PortfolioPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/careers/*" element={<CareersPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/*" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/privacy" element={<LegalPage />} />
        <Route path="/terms" element={<LegalPage />} />
        <Route path="/cookies" element={<LegalPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}
