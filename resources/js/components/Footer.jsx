
import React, { useEffect, useRef, useState } from 'react';
import '../../css/Footer.css';

import {
    FaLinkedinIn,
    FaFacebookF,
    FaInstagram,
    FaYoutube
} from 'react-icons/fa';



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

        if (footerRef.current) {
            observer.observe(footerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <footer
            className={`main-footer ${visible ? 'footer-visible' : ''}`}
            ref={footerRef}
        >
            <div className="footer-container">

                <div className="footer-top">

                    <div className="footer-about">
                        <h2>Bisani Brothers Private Limited</h2>

                        <p>
                            We partner with businesses to enable scalable growth
                            through execution, strong teams, and operational
                            excellence. We work as an extended arm to support
                            expansion, market reach, and performance, helping
                            organisations move faster, execute better, and grow
                            sustainably.
                        </p>

                        <div className="footer-socials">

                            {/* Facebook */}
                            <a href="https://www.facebook.com/profile.php?id=61582749106777"
                                target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                <FaFacebookF />
                            </a>

                            {/* Instagram */}
                            <a href="https://www.instagram.com/bisanibrothers/"
                                target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <FaInstagram />
                            </a>

                            {/* LinkedIn */}
                            <a href="https://www.linkedin.com/company/bisani-brothers/"
                                target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                <FaLinkedinIn />
                            </a>

                            {/* YouTube */}
                            <a href="https://www.youtube.com/@bisanibrothers"
                                target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                                <FaYoutube />
                            </a>

                        </div>
                    </div>

                    <div className="footer-links">
                        <h3>COMPANY</h3>
                        <a href="/about">About Us</a>
                        <a href="/case-studies">Case Studies</a>
                        <a href="/industriesPage">Industries</a>
                        <a href="/careers">Careers</a>
                        <a href="/blog">Blog & Insights</a>
                        <a href="/faqs">FAQs</a>
                        <a href="/contact">Contact Us</a>
                        <a
                            href="https://skill-art.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            CSR
                        </a>
                    </div>

                    <div className="footer-links">
                        <h3>SOLUTIONS</h3>
                        <a href="/sales-growth">Sales & Growth Solution</a>
                        <a href="/survey-market-research">Survey & Market Research</a>
                        <a href="/staffing-solutions">Staffing Solutions</a>
                        <a href="/btl-atl">BTL & ATL Activations</a>
                        <a href="/lending-collection">Lending & Collection</a>
                        <a href="/ev-infrastructure">EV Infrastructure Support</a>
                    </div>

                </div>

                <div className="footer-newsletter">
                    <h3>Get Business Insights</h3>
                    <p>
                        FinTech, staffing & execution trends — straight to your inbox.
                    </p>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Your work email"
                            required
                        />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 Bisani Brothers. All Rights Reserved.</p>

                    <div>
                        <a href="/privacy">Privacy Policy</a>
                        <span></span>
                        <a href="/terms">Terms of Service</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}
