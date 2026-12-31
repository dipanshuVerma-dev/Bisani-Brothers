
import React, { useEffect } from 'react';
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
import CaseStudyDetail from './components/CaseStudyDetail';
import { caseStudies } from './data/caseStudies';
import { services } from './data/services';
import About from './components/About';
import PartnerWithUs from './components/PartnerWithUs';
import WhyWorkWithUs from './components/WhyWorkWithUs';
import Contact from './components/Contact';
import Careers from './components/Careers';
import FAQs from './components/FAQs';
import Blog from './components/Blog';
import IndustriesPages from './components/IndustriesPages';
import IndustryPagesDetail from './components/IndustryPagesDetail';
import '../css/responsive.css';
import CaseStudies from './components/CaseStudies';
import Preloader from './components/Preloader';
import Privacy from './components/Privacy';
import Terms from './components/Terms';
import FloatingContactWidget from './components/FloatingContactWidget';

function App() {
    useEffect(() => {
        if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const motionTargets = document.querySelectorAll('#app section, #app footer');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('motion-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });

        motionTargets.forEach((element) => {
            element.classList.add('motion-reveal');
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const currentPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const currentService = services.find((service) => service.slug === currentPath);
    const caseStudySlug = currentPath.startsWith('case-studies/')
        ? currentPath.slice('case-studies/'.length)
        : null;
    const industrySlug = currentPath.startsWith('industries/')
        ? currentPath.slice('industries/'.length)
        : null;

    if (currentService) {
        return <ServiceDetail service={currentService} />;
    }

    if (caseStudySlug) {
        const caseStudy = caseStudies.find((study) => study.slug === caseStudySlug);
        return (
            <>
                <Navbar />
                <CaseStudyDetail caseStudy={caseStudy} />
                <TrustSection />
                <Footer />
            </>
        );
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

    if (currentPath === 'careers') {
        return (
            <>
                <Navbar />
                <Careers />
                <TrustSection />
                <Footer />
            </>
        );
    }

    if (currentPath === 'faqs') {
        return (
            <>
                <Navbar />
                <FAQs />
                <TrustSection />
                <Footer />
            </>
        );
    }

    if (currentPath === 'blog') {
        return (
            <>
                <Navbar />
                <Blog />
                <TrustSection />
                <Footer />
            </>
        );
    }

    if (currentPath === 'industriesPage') {
        return (
            <>
                <Navbar />
                <IndustriesPages />
                <TrustSection />
                <Footer />
            </>
        );
    }

    if (industrySlug) {
        return <IndustryPagesDetail slug={industrySlug} />;
    }

    if (currentPath === 'industries') {
        return (
            <>
                <Navbar />
                <IndustriesPages />
                <TrustSection />
                <Footer />
            </>
        );
    }

    if (currentPath === 'case-studies') {
        return (
            <>
                <Navbar />
                <CaseStudies />
                <TrustSection />
                <Footer />
            </>
        );
    }

    if (currentPath === 'privacy') {
        return (
            <>
                <Navbar />
                <Privacy />
                <TrustSection />
                <Footer />
            </>
        );
    }

    if (currentPath === 'terms') {
        return (
            <>
                <Navbar />
                <Terms />
                <TrustSection />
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
            <Footer />

        </>
    );
}


createRoot(document.getElementById('app')).render(
    <>
        <Preloader />
        <App />
        <FloatingContactWidget />
    </>
);
