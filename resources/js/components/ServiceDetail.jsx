import { ArrowRight, Check } from 'lucide-react';
import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import TrustSection from './TrustSection';
import ServiceEnquiryForm from './ServiceEnquiryForm';
import '../../css/service-detail.css';

const whyIntro = 'By acting as an extension of your sales organization, we help you reach new markets, onboard more customers, and deliver consistent results.';

export default function ServiceDetail({ service }) {
    useEffect(() => {
        document.title = `${service.title} | Bisani Brothers`;
        window.scrollTo(0, 0);
    }, [service.title]);

    return (
        <>
            <Navbar />
            <main>
                <section className="service-hero" style={{ '--service-hero-image': `url("${service.heroImage}")` }}>
                    <div className="service-hero-inner">
                        <div className="service-hero-content">
                            <span className="service-eyebrow">{service.eyebrow}</span>
                            <h1>{service.title}</h1>
                            <div className="service-title-rule" aria-hidden="true" />
                            <h2>{service.headline}</h2>
                            <p>{service.description}</p>
                            <a
                                className="service-know-more"
                 f               href="#contact-form"
                                onClick={(e) => {
                                    e.preventDefault();

                                    document.getElementById('contact-form')?.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start'
                                    });
                                }}
                            >
                                Know More <ArrowRight size={22} />
                            </a>
                        </div>
                    </div>
                </section>

                <section className="service-overview" id="service-details">
                    <div className="service-overview-inner">
                        <header className="service-section-heading">
                            <span>BUILT AROUND YOUR BUSINESS</span>
                            <h2>{service.introTitle}</h2>
                            <p>{service.overview}</p>
                        </header>

                        <section className="service-content-block">
                            <div className="service-content-heading">
                                <span>THE CHALLENGES</span>
                                <h2>Business Challenges We Solve</h2>
                                <p>{service.challengesIntro}</p>
                            </div>
                            <div className="service-challenges">
                                {service.challenges.map(([title, text], index) => (
                                    <article className="service-challenge" key={title}>
                                        <span className="service-card-number">0{index + 1}</span>
                                        <h3>{title}</h3>
                                        <p>{text}</p>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section className="service-content-block service-deliverables-block">
                            <div className="service-content-heading">
                                <span>OUR SOLUTIONS</span>
                                <h2>What We Deliver</h2>
                                <p>{service.deliverablesIntro}</p>
                            </div>
                            <div className="service-deliverables">
                                {service.deliverables.map((item) => (
                                    <div className="service-deliverable" key={item}>
                                        <span><Check size={18} /></span>{item}
                                    </div>
                                ))}
                            </div>
                        </section>

                        {service.detailSections.map((section) => (
                            <section className="service-detail-story" key={section.title}>
                                <div className="service-story-mark" aria-hidden="true"><service.icon size={28} /></div>
                                <div>
                                    <span className="service-story-label">SPECIALIST SUPPORT</span>
                                    <h2>{section.title}</h2>
                                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                                </div>
                            </section>
                        ))}

                        {service.faqs && (
                            <section className="service-faq-section">
                                <div className="service-content-heading">
                                    <span>COMMON QUESTIONS</span>
                                    <h2>Staffing Services FAQs</h2>
                                </div>
                                <div className="service-faq-list">
                                    {service.faqs.map(([question, answer]) => (
                                        <details key={question}>
                                            <summary>{question}</summary>
                                            <p>{answer}</p>
                                        </details>
                                    ))}
                                </div>
                            </section>
                        )}

                        <section className="service-why-section">
                            <div className="service-content-heading">
                                <span>WHY BISANI BROTHERS</span>
                                <h2>Why BBPL?</h2>
                            </div>
                            <div className="service-why-grid">
                                {service.whyChooseUs.map((item) => (
                                    <article key={item.title}>
                                        <span><Check size={18} /></span>
                                        <h3>{item.title}</h3>
                                        <p>{item.text}</p>
                                    </article>
                                ))}
                            </div>
                            <p className="service-why-summary">{whyIntro}</p>
                        </section>

                        <section className="service-cta">
                            <div>
                                <span>LET'S WORK TOGETHER</span>
                                <h2>{service.closingTitle}</h2>
                                <p>{service.closingText}</p>
                            </div>
                            <a href="#contact-form">
                                Submit an Enquiry <ArrowRight size={19} />
                            </a>
                        </section>
                    </div>
                </section>
            </main>
            <ServiceEnquiryForm serviceTitle={service.title} />
            <TrustSection />
            <Footer />
        </>
    );
}
