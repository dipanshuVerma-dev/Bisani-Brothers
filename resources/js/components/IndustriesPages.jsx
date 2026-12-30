
import React from 'react';
import {
    Wallet,
    Landmark,
    ShoppingBag,
    Leaf,
    GraduationCap,
    Radio,
    ArrowRight,
    Phone,
    Mail,
    MapPin,
    CheckCircle2
} from 'lucide-react';



import '../../css/industriesPages.css';

const industriesData = [
    {
        icon: Wallet,
        title: 'FinTech',
        description:
            'Merchant onboarding, QR/POS rollout, lending sales and field collections across India.',
        number: '01',
        slug: 'fintech'
    },
    {
        icon: Landmark,
        title: 'BFSI & NBFC',
        description:
            'Collection, sales, verification and workforce deployment for financial services.',
        number: '02',
        slug: 'bfsi-nbfc'
    },
    {
        icon: ShoppingBag,
        title: 'Retail & Consumer',
        description:
            'Shop-to-shop sales, retail audits, and brand visibility programs.',
        number: '03',
        slug: 'retail'
    },
    {
        icon: Leaf,
        title: 'EV & Green Mobility',
        description:
            'Charging station site surveys, partner onboarding and field verification.',
        number: '04',
        slug: 'ev-mobility'
    },
    {
        icon: GraduationCap,
        title: 'Education & EdTech',
        description:
            'Enrollment drives, campus outreach and survey programs.',
        number: '05',
        slug: 'education'
    },
    {
        icon: Radio,
        title: 'Telecom & Digital Services',
        description:
            'SIM, recharge, device and digital service distribution at scale.',
        number: '06',
        slug: 'telecom-digital-services'
    }
];

const Industries = () => {
    return (
        <>

            <main className="industries-page">

                {/* HERO */}
                <section className="industries-hero">
                    <div className="industries-hero-overlay"></div>

                    <div className="industries-container industries-hero-content">
                        <span className="industries-eyebrow">
                            INDUSTRIES WE SUPPORT
                        </span>

                        <h1>Industries We Serve</h1>

                        <p>
                            Specialized on-ground execution for high-growth
                            sectors across India
                        </p>

                        <div className="industries-hero-line"></div>
                    </div>
                </section>

                {/* INDUSTRIES */}
                <section className="industries-section">
                    <div className="industries-container">

                        <div className="industries-heading">
                            <span>OUR INDUSTRY EXPERTISE</span>

                            <h2>
                                Empowering Different Industries
                                <br />
                                With Scalable Solutions
                            </h2>

                            <p>
                                We understand that every industry has unique
                                challenges. Our on-ground teams deliver
                                execution-focused solutions designed around
                                your business requirements.
                            </p>
                        </div>

                        <div className="industries-grid">
                            {industriesData.map((industry) => {
                                const Icon = industry.icon;

                                return (
                                    <article
                                        className="industry-card"
                                        key={industry.number}
                                    >
                                        <div className="industry-card-top">
                                            <span className="industry-number">
                                                {industry.number}
                                            </span>

                                            <div className="industry-icon">
                                                <Icon size={27} strokeWidth={1.8} />
                                            </div>
                                        </div>

                                        <h3>{industry.title}</h3>

                                        <p>{industry.description}</p>

                                        <a
                                            href={`/industries/${industry.slug}`}
                                            className="industry-explore"
                                        >
                                            Explore
                                            <ArrowRight size={17} />
                                        </a>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* EXPERIENCE AND TRUST */}
                <section className="industry-trust-section">
                    <div className="industries-container">

                        <div className="industry-trust-heading">
                            <span>WHY BISANI BROTHERS</span>

                            <h2>
                                Experience, Expertise & Trust
                                <span> — Bisani Brothers</span>
                            </h2>

                            <p>
                                A registered pan-India offline service provider
                                with a measurable on-ground track record.
                            </p>
                        </div>

                        <div className="industry-trust-intro">
                            Across FinTech, BFSI, retail, education, and
                            agritech, Bisani Brothers acts as an offline
                            service provider — deploying sales, staffing,
                            and brand promotion activity teams tailored to
                            each industry's compliance and execution needs.
                        </div>

                        <div className="industry-trust-grid">

                            <div className="industry-trust-card">
                                <div className="industry-trust-icon">
                                    <CheckCircle2 size={24} />
                                </div>

                                <h3>Experience</h3>

                                <p>
                                    10+ years of field execution across
                                    FinTech, BFSI, retail, and allied sectors.
                                    150+ client engagements, 400,000+ retail
                                    outlets mapped, and 2,100+ professionals
                                    deployed nationwide.
                                </p>
                            </div>

                            <div className="industry-trust-card">
                                <div className="industry-trust-icon">
                                    <CheckCircle2 size={24} />
                                </div>

                                <h3>Expertise</h3>

                                <p>
                                    Our teams deliver Sales and Service
                                    Support, Staffing Services, Feet on Street
                                    Services, Gig Services, Third Party Payroll,
                                    BTL/ATL Field Force Services, Brand
                                    Promotion, EV Support and Verification
                                    Services.
                                </p>
                            </div>

                            <div className="industry-trust-card">
                                <div className="industry-trust-icon">
                                    <CheckCircle2 size={24} />
                                </div>

                                <h3>Authoritativeness</h3>

                                <p>
                                    Bisani Brothers Private Limited is
                                    headquartered in Lucknow with operations
                                    in Mumbai and Gurugram. Founded by
                                    Mr. Ashish Bisani, we work as an extension
                                    of client sales and operations teams.
                                </p>
                            </div>

                            <div className="industry-trust-card">
                                <div className="industry-trust-icon">
                                    <CheckCircle2 size={24} />
                                </div>

                                <h3>Trustworthiness</h3>

                                <p>
                                    Registered company identity, published
                                    privacy and terms policies, verified
                                    contact channels and ethical field
                                    protocols support confident,
                                    long-term partnerships.
                                </p>
                            </div>

                        </div>

                        <div className="industry-trust-actions">
                            <a href="/sales-growth" className="industry-primary-btn">
                                Explore Our Services
                                <ArrowRight size={18} />
                            </a>

                            <a href="/contact" className="industry-outline-btn">
                                Contact Our Team
                            </a>
                        </div>

                    </div>
                </section>

                {/* CONTACT */}
                <section
                    className="industry-contact-section"
                    id="industry-contact"
                >
                    <div className="industries-container industry-contact-inner">

                        <div className="industry-contact-content">
                            <span>LET'S WORK TOGETHER</span>

                            <h2>
                                Ready to Grow Your Business?
                            </h2>

                            <p>
                                Connect with our team to discuss your business
                                requirements and on-ground execution needs.
                            </p>
                        </div>

                        <div className="industry-contact-details">

                            <a href="tel:+915224530208">
                                <Phone size={19} />
                                <span>+91-522-4530208</span>
                            </a>

                            <a href="mailto:contact@bisanibrother.com">
                                <Mail size={19} />
                                <span>contact@bisanibrother.com</span>
                            </a>

                            <div>
                                <MapPin size={19} />
                                <span>Lucknow, Mumbai & Gurugram</span>
                            </div>

                        </div>

                        <a href="/contact" className="industry-contact-btn">
                            Get in Touch
                            <ArrowRight size={18} />
                        </a>

                    </div>
                </section>

            </main>

        </>
    );
};

export default Industries;
