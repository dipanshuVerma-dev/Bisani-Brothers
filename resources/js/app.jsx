
import React from 'react';
import { createRoot } from 'react-dom/client';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Industries from './components/Industries';
import Testimonials from './components/Testimonials';
import TrustedBrands from './components/TrustedBrands';
import BusinessOverview from './components/BusinessOverview';
import HowWeWork from './components/HowWeWork';
import ContactSection from './components/ContactSection';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import ServiceDetail from './components/ServiceDetail';
import { services } from './data/services';
import '../css/responsive.css';
import About from './components/About';
import PartnerWithUs from './components/PartnerWithUs';
import WhyWorkWithUs from './components/WhyWorkWithUs';
import Contact from './components/Contact';

function App() {
    const currentPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const currentService = services.find((service) => service.slug === currentPath);

    if (currentService) {
        return <ServiceDetail service={currentService} />;
    }

    if (currentPath === 'about') {
        return (
            <>
                <Navbar />
                <About />
                <TrustSection />
                <Footer />
            </>
        );
    }

    if (currentPath === 'partner-with-us') {
        return (
            <>
                <Navbar />
                <PartnerWithUs />
                {/* <TrustSection /> */}
                <Footer />
            </>
        );
    }

    if (currentPath === 'why-work-with-us') {
        return (
            <>
                <Navbar />
                <WhyWorkWithUs />
                <Footer />
            </>
        );
    }

    if (currentPath === 'contact') {
        return (
            <>
                <Navbar />
                <Contact />
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <Hero />
            <Stats />
            <Services />
            <Industries />
            <Testimonials />
            <TrustedBrands />
            <BusinessOverview />
            <HowWeWork />
            <ContactSection />
            <TrustSection />
            {/* <About /> */}
            <Footer />

        </>
    );
}

createRoot(document.getElementById('app')).render(<App />);
