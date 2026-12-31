import { useState } from 'react';
import { ArrowRight, ChevronDown, Circle, Menu, Search, X } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { services } from '../data/services';
import '../../css/navbar.css';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);

    const closeMenus = () => {
        setMenuOpen(false);
        setServicesOpen(false);
    };

    return (
        <>

            {/* TOP ANNOUNCEMENT BAR */}

            <div className="top-bar">
                <div className="top-bar-content">

                    <div className="top-bar-marquee">
                        <div className="top-bar-text">

                            <div className="top-bar-message">
                                <span>
                                    Empowering Businesses with Smart, Scalable Solutions
                                </span>
                                <Circle size={6} aria-hidden="true" />
                            </div>

                            <div className="top-bar-message" aria-hidden="true">
                                <span>
                                    Empowering Businesses with Smart, Scalable Solutions
                                </span>
                                <Circle size={6} aria-hidden="true" />
                            </div>

                            <div className="top-bar-message" aria-hidden="true">
                                <span>
                                    Empowering Businesses with Smart, Scalable Solutions
                                </span>
                                <Circle size={6} aria-hidden="true" />
                            </div>

                            <div className="top-bar-message" aria-hidden="true">
                                <span>
                                    Empowering Businesses with Smart, Scalable Solutions
                                </span>
                                <Circle size={6} aria-hidden="true" />
                            </div>

                            <div className="top-bar-message" aria-hidden="true">
                                <span>
                                    Empowering Businesses with Smart, Scalable Solutions
                                </span>
                                <Circle size={6} aria-hidden="true" />
                            </div>

                        </div>
                    </div>

                    {/* SOCIAL MEDIA ICONS */}

                    <div className="social-links">

                        <a
                            href="https://www.facebook.com/profile.php?id=61582749106777"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                        >
                            <FaFacebookF />
                        </a>

                        <a
                            href="https://www.instagram.com/bisanibrothers/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href="https://www.linkedin.com/company/bisani-brothers/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedinIn />
                        </a>

                        <a
                            href="https://www.youtube.com/@bisanibrothers"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube"
                        >
                            <FaYoutube />
                        </a>

                    </div>

                </div>
            </div>

            <header className="main-navbar">
                <div className="navbar-container">
                    <a href="/" className="navbar-logo" aria-label="Bisani Brothers home">
                        <img src="/images/bg/logos.png" alt="Bisani Brothers Logo" />
                    </a>

                    <nav className={`navbar-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
                        <a href="/" onClick={closeMenus}>Home</a>
                        <a href="/about" onClick={closeMenus}>About</a>
                        <div className={`nav-services-item ${servicesOpen ? 'services-open' : ''}`}>
                            <button
                                className="nav-services-trigger"
                                type="button"
                                aria-expanded={servicesOpen}
                                onClick={() => setServicesOpen((open) => !open)}
                            >
                                Services <ChevronDown size={16} aria-hidden="true" />
                            </button>
                            <div className="service-dropdown">
                                {services.map((service) => (
                                    <a href={`/${service.slug}`} key={service.slug} onClick={closeMenus}>
                                        <span>{service.navTitle}</span>
                                        <span className="service-dropdown-arrow" aria-hidden="true"><ArrowRight size={16} /></span>
                                    </a>
                                ))}
                            </div>
                        </div>
                        <a href="/partner-with-us" onClick={closeMenus}>Partner With Us</a>
                        <a href="/why-work-with-us" onClick={closeMenus}>Why Work With Us</a>
                        <a href="/contact" onClick={closeMenus}>Contact Us</a>
                    </nav>

                    <div className="navbar-search">
                        <input type="search" placeholder="Search..." aria-label="Search" />
                        <Search size={16} aria-hidden="true" />
                    </div>

                    <button
                        className="navbar-menu-toggle"
                        type="button"
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                        onClick={() => { setMenuOpen((open) => !open); setServicesOpen(false); }}
                    >
                        {menuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>
        </>
    );
}
