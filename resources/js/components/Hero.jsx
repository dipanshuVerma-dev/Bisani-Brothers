
import '../../css/hero.css';
import { ArrowRight } from 'lucide-react';

function Hero() {
    return (
        <section className="hero-section">

            <div className="hero-overlay"></div>

            <div className="hero-container">

                <div className="hero-content">

                    <h1>
                        <span>Offline & Online</span>
                        <span>Sales, Service</span>
                        <span>Support</span>
                    </h1>

                    <h2>
                        and Field Force Solutions
                        <br />
                        Partner
                    </h2>

                    <p>
                        Empowering businesses with smart, scalable strategies
                        and the tools to scale your business.
                    </p>

                    <div className="hero-buttons">

                        <button
                            type="button"
                            className="hero-primary-btn"
                            onClick={() => {
                                document.getElementById('contact-form')?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start'
                                });
                            }}
                        >
                            Connect for Growth <span><ArrowRight size={20} aria-hidden="true" /></span>
                        </button>

                        <button
                            type="button"
                            className="hero-secondary-btn"
                            onClick={() => {
                                document.getElementById('our-services')?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start'
                                });
                            }}
                        >
                            Our Services
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;
