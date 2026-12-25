
import React from 'react';
import {
    Users,
    BarChart3,
    Eye,
    Clock,
    Target,
    ArrowRight,
    CheckCircle2
} from 'lucide-react';

import '../../css/why-work-with-us.css';

const challenges = [
    {
        icon: Users,
        title: 'Team Management',
        description: 'Difficulty building and managing reliable on-ground teams.'
    },
    {
        icon: BarChart3,
        title: 'Inconsistent Execution',
        description: 'Inconsistent execution across different cities or regions.'
    },
    {
        icon: Eye,
        title: 'Limited Visibility',
        description: 'Limited visibility into sales performance and field operations.'
    },
    {
        icon: Clock,
        title: 'Operational Delays',
        description: 'Delays in merchant onboarding, customer acquisition, or collections.'
    },
    {
        icon: Target,
        title: 'Measuring Impact',
        description: 'Challenges in running large-scale campaigns with measurable impact.'
    }
];

const services = [
    {
        icon: BarChart3,
        title: 'Sales & Growth Solutions',
        description: 'Structured sales execution supporting merchant onboarding, lead generation, and conversions across FinTech, BFSI, and lending.',
        link: '/sales-growth'
    },
    {
        icon: Eye,
        title: 'Survey & Market Research',
        description: 'On-ground data collection and market insights that help businesses understand customers, validate opportunities, and make decisions.',
        link: '/survey-market-research'
    },
    {
        icon: Users,
        title: 'Staffing Solutions',
        description: 'Deployment of trained, scalable manpower across industries to support sales, operations, and business expansion.',
        link: '/staffing-solutions'
    },
    {
        icon: Target,
        title: 'BTL & ATL Activation',
        description: 'End-to-end execution of brand activations, product launches, and promotional campaigns designed to drive visibility.',
        link: '/btl-atl'
    },
    {
        icon: CheckCircle2,
        title: 'Lending & Collections',
        description: 'Dedicated teams and call center support for lending sales and compliant collections, ensuring efficiency and trust.',
        link: '/lending-collection'
    }
];

const steps = [
    {
        number: '01',
        title: 'Align',
        description: 'We understand your business goals, market context, and execution requirements.'
    },
    {
        number: '02',
        title: 'Deploy',
        description: 'We set up trained teams, tools, and workflows aligned to your objectives.'
    },
    {
        number: '03',
        title: 'Execute',
        description: 'Our teams represent your brand on ground and across customer touchpoints.'
    },
    {
        number: '04',
        title: 'Optimize',
        description: 'We track performance, refine processes, and continuously improve outcomes.'
    }
];

const trustItems = [
    {
        title: 'Experience',
        description: '10+ years of field execution across FinTech, BFSI, retail, and allied sectors. 150+ client engagements, 400,000+ retail outlets mapped, and 2,100+ professionals deployed nationwide.'
    },
    {
        title: 'Expertise',
        description: 'Our teams deliver Sales And Service Support, Staffing Services, Feet on Street Services, Gig Services, Third Party Payroll Services, BTL ATL Field Force Services, Brand Promotion Activity, B2B and B2C Services, EV Support Services, Verification Services, and Financial Services Provider support.'
    },
    {
        title: 'Authoritativeness',
        description: 'Bisani Brothers Private Limited is headquartered in Lucknow with operations in Mumbai and Gurugram. We work as an extension of client sales and operations teams with documented processes and transparent reporting.'
    },
    {
        title: 'Trustworthiness',
        description: 'Registered company identity, published privacy and terms policies, verified contact channels, and ethical field protocols support confident, long-term partnerships.'
    }
];

function WhyWorkWithUs() {
    const handleSubmit = (e) => {
        e.preventDefault();

        alert('Please connect the form with your backend to submit the enquiry.');
    };

    return (
        <main className="why-page">

            {/* Hero Section */}
            <section className="why-hero">
                <div className="why-container">
                    <div className="why-hero-content">

                        <h1>
                            <span>Execution That</span>
                            <strong>Businesses Can Rely On.</strong>
                        </h1>

                        <p>
                            We support businesses with structured teams, disciplined
                            processes, and on-ground execution that delivers consistent outcomes.
                        </p>

                        <a href="/contact-us" className="why-primary-btn">
                            Talk to Our Team <ArrowRight size={15} />
                        </a>

                    </div>
                </div>
            </section>

            {/* Introduction Section */}
            <section className="why-intro why-section">
                <div className="why-container">

                    <div className="why-intro-content">
                        <h2>Scaling is limited by Execution.</h2>

                        <p>
                            Scaling a business is rarely limited by ideas — it's limited by
                            execution. As businesses expand across regions, products, and
                            customer segments, managing sales, people, and on-ground
                            operations becomes increasingly complex.
                        </p>

                        <p>
                            At Bisani Brothers, we partner with organizations to take
                            ownership of execution — helping them focus on growth while
                            we manage the teams, processes, and delivery required to get there.
                        </p>
                    </div>

                </div>
            </section>

            {/* Common Challenges Section */}
            <section className="why-challenges why-section">
                <div className="why-container">

                    <div className="why-section-heading">
                        <h2>Common Challenges Businesses Face</h2>
                        <p>
                            These gaps slow momentum and make growth harder to sustain.
                        </p>
                    </div>

                    <div className="why-challenge-grid">
                        {challenges.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <article className="why-challenge-card" key={index}>
                                    <div className="why-icon">
                                        <Icon size={19} strokeWidth={2} />
                                    </div>

                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </article>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* Services Section */}
            <section className="why-services why-section">
                <div className="why-container">

                    <div className="why-section-heading">
                        <h2>How We Support Your Business</h2>
                        <p>
                            Integrated execution support designed to work independently or together.
                        </p>
                    </div>

                    <div className="why-service-grid">
                        {services.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <article className="why-service-card" key={index}>

                                    <div className="why-service-icon">
                                        <Icon size={20} />
                                    </div>

                                    <h3>{service.title}</h3>

                                    <p>{service.description}</p>

                                    <a href={service.link}>
                                        Explore Solution <ArrowRight size={13} />
                                    </a>

                                </article>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* Process Section */}
            <section className="why-process why-section">
                <div className="why-container">

                    <div className="why-section-heading">
                        <h2>How We Work with Clients</h2>
                    </div>

                    <div className="why-process-grid">
                        {steps.map((step, index) => (
                            <article className="why-process-card" key={index}>

                                <div className="why-step-number">
                                    {step.number}
                                </div>

                                <h3>{step.title}</h3>

                                <p>{step.description}</p>

                            </article>
                        ))}
                    </div>

                </div>
            </section>

            {/* Contact Section */}
            <section className="why-contact why-section">
                <div className="why-container">

                    <div className="why-contact-heading">
                        <h2>Let's Connect</h2>

                        <p>
                            If you're looking for reliable on-ground execution to support
                            sales growth, market entry, or compliance-led activities,
                            we'd be glad to understand your requirements.
                        </p>
                    </div>

                    <div className="why-contact-card">

                        <form className="why-contact-form" onSubmit={handleSubmit}>

                            <h3>Talk to Us</h3>

                            <div className="why-form-fields">

                                <div className="why-form-group">
                                    <label htmlFor="why-name">Full Name</label>
                                    <input
                                        id="why-name"
                                        type="text"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                <div className="why-form-group">
                                    <label htmlFor="why-email">Email Address</label>
                                    <input
                                        id="why-email"
                                        type="email"
                                        placeholder="john@company.com"
                                        required
                                    />
                                </div>

                                <div className="why-form-group">
                                    <label htmlFor="why-phone">Contact Number</label>
                                    <input
                                        id="why-phone"
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        required
                                    />
                                </div>

                                <div className="why-form-group">
                                    <label htmlFor="why-industry">Industry</label>
                                    <select id="why-industry" required defaultValue="">
                                        <option value="" disabled>Select Industry</option>
                                        <option value="FinTech">FinTech</option>
                                        <option value="BFSI">BFSI</option>
                                        <option value="Retail">Retail</option>
                                        <option value="E-commerce">E-commerce</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                            </div>

                            <div className="why-form-group why-form-full">
                                <label>Services You're Interested In</label>

                                <div className="why-checkbox-grid">
                                    {services.map((service, index) => (
                                        <label className="why-checkbox" key={index}>
                                            <input
                                                type="checkbox"
                                                name="services"
                                                value={service.title}
                                            />
                                            <span>{service.title}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="why-form-group why-form-full">
                                <label htmlFor="why-requirement">
                                    Brief Requirement (Optional)
                                </label>

                                <textarea
                                    id="why-requirement"
                                    rows="4"
                                    placeholder="Tell us briefly what you're looking to achieve..."
                                />
                            </div>

                            <div className="why-form-submit">
                                <button type="submit" className="why-primary-btn">
                                    Submit Requirement
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="why-trust why-section">
                <div className="why-container">

                    <div className="why-section-heading">
                        <h2>Experience, Expertise & Trust — Bisani Brothers</h2>

                        <p>
                            A registered pan-India offline service provider with a
                            measurable on-ground track record.
                        </p>
                    </div>

                    <p className="why-trust-intro">
                        Businesses choose Bisani Brothers for integrated offline and
                        online services — from B2B and B2C sales execution to staffing,
                        BTL ATL field force, and financial services provider support
                        with measurable accountability.
                    </p>

                    <div className="why-trust-grid">
                        {trustItems.map((item, index) => (
                            <article className="why-trust-card" key={index}>

                                <div className="why-trust-card-top">
                                    <span>{index + 1}</span>
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                            </article>
                        ))}
                    </div>

                    <div className="why-trust-links">
                        <a href="/sales-growth">Explore our services</a>
                        <a href="/contact-us">View our details</a>
                        <a href="/contact-us">Contact our team</a>
                    </div>

                </div>
            </section>

        </main>
    );
}

export default WhyWorkWithUs;
