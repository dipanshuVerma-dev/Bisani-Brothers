import React, { useEffect, useRef, useState } from 'react';
import '../../css/Footer.css';

import {
    FaLinkedinIn,
    FaFacebookF,
    FaInstagram,
    FaYoutube
} from 'react-icons/fa';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
    const footerRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (footerRef.current) observer.observe(footerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <footer className={`main-footer ${visible ? 'footer-visible' : ''}`} ref={footerRef}>
            <div className="footer-container">
                <div className="footer-main">
                    <div className="footer-about">
                        <a className="footer-brand" href="/" aria-label="Bisani Brothers home">
                            <img src="/images/bg/logos.png" alt="Bisani Brothers" />
                            <h1>Bisani Brothers pvt. Ltd.</h1>
                        </a>
                        <p>
                            Your on-ground growth partner for sales, staffing, field operations,
                            and brand activation across India.
                        </p>
                        <div className="footer-socials" aria-label="Social media">
                            <a href="https://www.facebook.com/profile.php?id=61582749106777" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
                            <a href="https://www.instagram.com/bisanibrothers/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
                            <a href="https://www.linkedin.com/company/bisani-brothers/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
                            <a href="https://www.youtube.com/@bisanibrothers" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
                        </div>
                    </div>

                    <nav className="footer-links" aria-label="Company links">
                        <h3>Company</h3>
                        <a href="/about">About us</a>
                        <a href="/case-studies">Case studies</a>
                        <a href="/industriesPage">Industries</a>
                        <a href="/careers">Careers</a>
                        <a href="/blog">Blog &amp; insights</a>
                        <a href="/faqs">FAQs</a>
                        <a href="https://skill-art.org/" target="_blank" rel="noopener noreferrer">CSR</a>
                    </nav>

                    <nav className="footer-links" aria-label="Solutions">
                        <h3>Solutions</h3>
                        <a href="/sales-growth">Sales &amp; growth</a>
                        <a href="/survey-market-research">Survey &amp; market research</a>
                        <a href="/staffing-solutions">Staffing solutions</a>
                        <a href="/btl-atl">BTL &amp; ATL activations</a>
                        <a href="/lending-collection">Lending &amp; collection</a>
                        <a href="/ev-infrastructure">EV infrastructure support</a>
                    </nav>

                    <div className="footer-contact">
                        <h3>Get in touch</h3>
                        <a href="tel:+915224530208"><Phone size={17} aria-hidden="true" /><span>+91-522-4530208</span></a>
                        <a href="mailto:contact@bisanibrother.com"><Mail size={17} aria-hidden="true" /><span>contact@bisanibrother.com</span></a>
                        <div><MapPin size={17} aria-hidden="true" /><span>Lucknow, Mumbai &amp; Gurugram</span></div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} Bisani Brothers. All rights reserved.</p>
                    <nav aria-label="Legal links">
                        <a href="/privacy">Privacy policy</a>
                        <a href="/terms">Terms of service</a>
                    </nav>
                </div>
            </div>
        </footer>
    );
}