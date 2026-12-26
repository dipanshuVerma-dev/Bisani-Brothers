
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Handshake, Send } from 'lucide-react';
import '../../css/ContactSection.css';

export default function ContactSection() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="contact-form"
            className={`contact-section ${visible ? 'show' : ''}`}
            ref={sectionRef}
        >
            <div className="contact-container">

                <div className="contact-content">
                    <h2>
                        Let's Grow <span>Together</span>
                    </h2>

                    <p>
                        Whether you're a business looking to scale with the
                        right execution partner, or an individual or agency
                        seeking opportunities to work on impactful projects,
                        we have a place for you.
                    </p>

                    <div className="contact-actions">
                        <div>
                            <small>FOR BUSINESSES</small>
                            <a href="/why-work-with-us" className="contact-btn primary">
                                Explore Solutions <span><ArrowRight size={18} aria-hidden="true" /></span>
                            </a>
                        </div>

                        <div>
                            <small>FOR PARTNERS</small>
                            <a href="/partner-with-us" className="contact-btn secondary">
                                Become a Sales Partner <span><Handshake size={18} aria-hidden="true" /></span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="contact-form">
                    <h3>Get in Touch</h3>
                    <p>Have a question? Fill out the form below.</p>

                    <form>
                        <div className="form-grid">
                            <input type="text" placeholder="Your Name" />
                            <input type="email" placeholder="Email Address" />
                            <input type="tel" placeholder="Phone Number" />
                            <input type="text" placeholder="Subject / City" />
                        </div>

                        <textarea placeholder="How can we help you?"></textarea>

                        <button type="submit">
                            Send Message <span><Send size={18} aria-hidden="true" /></span>
                        </button>
                    </form>
                </div>

            </div>
        </section>
    );
}
