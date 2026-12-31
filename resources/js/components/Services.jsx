
import '../../css/services.css';
import { ArrowRight } from 'lucide-react';
import { services } from '../data/services';

function Services() {
    return (
        <section id="our-services" className="services-section">
            <div className="services-container">

                <div className="services-heading">
                    <h2>Our Services</h2>
                    <p>
                        End-to-end scalable solutions designed for growing
                        businesses, built for scale, impact, and operational excellence.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service) => (
                        <a
                            href={`/${service.slug}`}
                            className="service-card"
                            key={service.slug}
                        >
                            <div className="service-icon" aria-hidden="true">
                                <service.icon size={28} />
                            </div>

                            <h3>{service.navTitle}</h3>

                            <p>{service.description}</p>

                            <span className="service-link">
                                {service.eyebrow}
                                <ArrowRight size={16} />
                            </span>
                        </a>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Services;
