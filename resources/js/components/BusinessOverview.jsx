
import React from 'react';
import { Check, MapPin, TrendingUp } from 'lucide-react';
import '../../css/business-overview.css';

const businessHighlights = [
    {
        number: '01',
        title: 'Sales & Growth',
        description: 'Merchant onboarding, lead generation and business expansion.'
    },
    {
        number: '02',
        title: 'Staffing Solutions',
        description: 'Trained manpower, field teams and third-party payroll support.'
    },
    {
        number: '03',
        title: 'Market Research',
        description: 'Ground-level surveys, verification and actionable insights.'
    },
    {
        number: '04',
        title: 'Field Execution',
        description: 'BTL, ATL, brand promotion and EV infrastructure support.'
    }
];

function BusinessOverview() {
    return (
        <section className="business-overview">

            <div className="business-overview-container">

                {/* Section Heading */}
                <div className="business-overview-top">

                    <div className="business-overview-heading">
                        <span className="business-overview-label">
                            ABOUT OUR BUSINESS
                        </span>

                        <h2>
                            Empowering Businesses with
                            <span> Smart, Scalable Solutions</span>
                        </h2>

                        <div className="business-overview-line"></div>
                    </div>

                    <div className="business-overview-intro">
                        <p>
                            Bisani Brothers partners with businesses that need
                            reliable sales execution, staffing deployment, and
                            market research at scale.
                        </p>

                        <p>
                            From FinTech and BFSI to education, agritech, and
                            retail, we help organisations expand faster with
                            disciplined field teams, structured reporting,
                            and measurable outcomes.
                        </p>
                    </div>

                </div>

                {/* Business Description */}
                <div className="business-overview-description">
                    <p>
                        Our smart, scalable solutions cover merchant onboarding,
                        lead generation, BTL and ATL activations, lending and
                        collection support, and EV infrastructure rollout.
                        Whether you are launching in new cities or strengthening
                        last-mile coverage, we align with your business goals
                        and deliver on-ground performance you can track.
                    </p>

                    <p>
                        Headquartered in Lucknow and serving clients nationwide,
                        Bisani Brothers combines local market knowledge with
                        process-driven execution. Businesses choose us for
                        transparent operations, trained manpower, and a
                        partnership model built for sustainable growth — not
                        one-off campaigns.
                    </p>
                </div>

                {/* Business Highlights */}
                <div className="business-overview-cards">

                    {businessHighlights.map((item) => (
                        <div className="business-overview-card" key={item.number}>

                            <span className="business-card-number">
                                {item.number}
                            </span>

                            <div className="business-card-icon">
                                <TrendingUp size={24} aria-hidden='true' />
                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                        </div>
                    ))}

                </div>

                {/* Bottom Information */}
                <div className="business-overview-bottom">

                    <div className="business-bottom-item">
                        <span className="business-bottom-icon"><MapPin size={23} aria-hidden="true" /></span>
                        <div>
                            <strong>Headquartered in Lucknow</strong>
                            <p>Local expertise, nationwide reach</p>
                        </div>
                    </div>

                    <div className="business-bottom-divider"></div>

                    <div className="business-bottom-item">
                        <span className="business-bottom-icon"><Check size={23} aria-hidden="true" /></span>
                        <div>
                            <strong>Built Around Accountability</strong>
                            <p>Reliable execution and measurable outcomes</p>
                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default BusinessOverview;
