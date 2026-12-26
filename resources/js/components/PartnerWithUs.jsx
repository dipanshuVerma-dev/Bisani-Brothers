
import React from 'react';
import { ArrowRight, Check, Mail, Phone, TrendingUp } from 'lucide-react';
import TrustSection from './TrustSection';
import '../../css/partner-with-us.css';

const opportunities = [
    'Sales and merchant onboarding initiatives',
    'Market surveys, audits, and customer verification',
    'Field activation and brand outreach programs',
    'Lending support, documentation, and collections assistance',
    'Territory expansion and pilot market projects'
];

const benefits = [
    {
        number: '01',
        title: 'Access to Consistent Projects',
        description: 'We work with established businesses across sectors, creating a steady pipeline of execution-led assignments.'
    },
    {
        number: '02',
        title: 'Structured Work Environment',
        description: "Clear scopes, defined processes, and execution guidelines ensure you always know what's expected."
    },
    {
        number: '03',
        title: 'Training & On-ground Support',
        description: 'We provide necessary training, tools, and guidance before and during project execution.'
    },
    {
        number: '04',
        title: 'Inclusive Opportunity Platform',
        description: 'Opportunities are open to people from different backgrounds and experience levels.'
    },
    {
        number: '05',
        title: 'Performance-Linked Earnings',
        description: 'Earnings are linked to execution and outcomes, rewarding consistency and commitment.'
    },
    {
        number: '06',
        title: 'Reliable Monthly Payouts',
        description: 'Payouts follow a transparent monthly cycle to help partners manage their finances.'
    }
];

const testimonials = [
    {
        initial: 'R',
        name: 'Rahul Verma',
        role: 'Field Sales Associate',
        message: 'Working with Bisani Brothers gave me exposure to well-structured projects. The clarity in process and regular support helped me perform better and grow steadily.'
    },
    {
        initial: 'N',
        name: 'Neha Sharma',
        role: 'On-ground Operations Partner',
        message: 'The guidance and transparency stood out for me. It’s a dependable platform for anyone serious about working and building confidence through real projects.'
    },
    {
        initial: 'A',
        name: 'Amit Kulkarni',
        role: 'Agency Partner',
        message: 'We were looking for consistent execution projects for our team. The coordination, planning, and payment structure made this a reliable long-term association.'
    }
];

function PartnerWithUs() {

    const handleSubmit = (event) => {
        event.preventDefault();

        alert(
            'Application form design is ready. Laravel backend integration is required to submit and store applications.'
        );
    };

    return (
        <main className="partner-page">

            {/* HERO SECTION */}
            <section className="partner-hero">
                <div className="partner-hero-overlay"></div>

                <div className="partner-container">
                    <div className="partner-hero-content">
                        <span className="partner-eyebrow">
                            GROW WITH BISANI BROTHERS
                        </span>

                        <h1>
                            Partner <span>With Us</span>
                        </h1>

                        <p>
                            Opportunities built for individuals and teams
                            ready to grow with real projects.
                        </p>

                        <a href="#partner-application" className="partner-primary-btn">
                            Apply to Work on Projects
                            <span><ArrowRight size={18} aria-hidden="true" /></span>
                        </a>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="partner-intro-section">
                <div className="partner-container">

                    <div className="partner-intro-grid">

                        <div className="partner-section-heading">
                            <span className="partner-eyebrow">
                                BECOME A PARTNER
                            </span>

                            <h2>
                                Grow With Real
                                <span>Business Opportunities</span>
                            </h2>

                            <div className="partner-heading-line"></div>
                        </div>

                        <div className="partner-intro-content">
                            <p>
                                At Bisani Brothers, we create structured work
                                opportunities for individuals, agencies, and
                                teams to participate in large-scale business
                                execution projects across India.
                            </p>

                            <p>
                                Whether you're an independent professional or
                                an organization with an on-ground workforce,
                                we offer access to projects, clear processes,
                                and reliable engagement — enabling you to
                                earn, learn, and grow alongside expanding
                                businesses.
                            </p>

                            <p>
                                With <strong>2,100+ people</strong> already
                                associated with us, our network is built on
                                trust, execution, and long-term collaboration.
                            </p>
                        </div>

                    </div>

                </div>
            </section>

            {/* OPPORTUNITIES */}
            <section className="partner-opportunities-section">
                <div className="partner-container">

                    <div className="partner-centered-heading">
                        <span className="partner-eyebrow">
                            FIND YOUR OPPORTUNITY
                        </span>

                        <h2>Opportunities You Can Work On</h2>

                        <p>
                            We engage partners across a wide range of
                            on-ground and field execution projects.
                        </p>
                    </div>

                    <div className="partner-opportunity-list">
                        {opportunities.map((item, index) => (
                            <div className="partner-opportunity-item" key={index}>
                                <span className="partner-check"><Check size={18} aria-hidden="true" /></span>
                                <p>{item}</p>
                            </div>
                        ))}
                    </div>

                    <p className="partner-opportunity-note">
                        Opportunities vary by region, scale, and duration —
                        allowing both individuals and agencies to find work
                        aligned with their capacity.
                    </p>

                </div>
            </section>

            {/* BENEFITS */}
            <section className="partner-benefits-section">
                <div className="partner-container">

                    <div className="partner-centered-heading">
                        <span className="partner-eyebrow">
                            PARTNER ADVANTAGES
                        </span>

                        <h2>What We Offer Our Partners</h2>

                        <p>
                            A structured platform designed to support
                            consistent work and long-term collaboration.
                        </p>
                    </div>

                    <div className="partner-benefit-grid">
                        {benefits.map((item) => (
                            <div className="partner-benefit-card" key={item.number}>
                                <span className="partner-benefit-number">
                                    {item.number}
                                </span>

                                <div className="partner-benefit-icon"><TrendingUp size={24} aria-hidden="true" /></div>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* WHY TRUST US */}
            <section className="partner-trust-section">
                <div className="partner-container">

                    <div className="partner-centered-heading">
                        <span className="partner-eyebrow">
                            OUR TRACK RECORD
                        </span>

                        <h2>Why People Trust Working With Us</h2>
                    </div>

                    <div className="partner-trust-grid">

                        <div className="partner-trust-item">
                            <strong>2,100+</strong>
                            <p>Individuals engaged across projects</p>
                        </div>

                        <div className="partner-trust-item">
                            <strong>Proven</strong>
                            <p>Experience managing large, distributed field teams</p>
                        </div>

                        <div className="partner-trust-item">
                            <strong>Clear</strong>
                            <p>Communication and structured execution models</p>
                        </div>

                        <div className="partner-trust-item">
                            <strong>Long-term</strong>
                            <p>Collaboration mindset, not one-off assignments</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="partner-testimonials-section">
                <div className="partner-container">

                    <div className="partner-centered-heading">
                        <span className="partner-eyebrow">
                            PARTNER EXPERIENCES
                        </span>

                        <h2>Voices from the Field</h2>
                    </div>

                    <div className="partner-testimonial-grid">
                        {testimonials.map((item) => (
                            <article className="partner-testimonial-card" key={item.name}>

                                <div className="partner-quote-mark">“</div>

                                <p className="partner-testimonial-message">
                                    {item.message}
                                </p>

                                <div className="partner-testimonial-author">
                                    <div className="partner-avatar">
                                        {item.initial}
                                    </div>

                                    <div>
                                        <h3>{item.name}</h3>
                                        <span>{item.role}</span>
                                    </div>
                                </div>

                            </article>
                        ))}
                    </div>

                </div>
            </section>

            {/* APPLICATION FORM */}
            <section className="partner-application-section" id="partner-application">
                <div className="partner-container">

                    <div className="partner-application-grid">

                        <div className="partner-application-info">
                            <span className="partner-eyebrow">
                                JOIN OUR NETWORK
                            </span>

                            <h2>
                                Apply to Work on
                                <span>Projects</span>
                            </h2>

                            <p>
                                Fill in your details below to join our network.
                                Share your information and tell us how you
                                would like to work with Bisani Brothers.
                            </p>

                            <div className="partner-contact-list">

                                <a href="mailto:contact@bisanibrother.com">
                                    <span className="partner-contact-icon"><Mail size={20} aria-hidden="true" /></span>
                                    <div>
                                        <small>Send an Email</small>
                                        <strong>contact@bisanibrother.com</strong>
                                    </div>
                                </a>

                                <a href="tel:+915224530208">
                                    <span className="partner-contact-icon"><Phone size={20} aria-hidden="true" /></span>
                                    <div>
                                        <small>Call Us Directly</small>
                                        <strong>+91-522-4530208</strong>
                                    </div>
                                </a>

                            </div>
                        </div>

                        <div className="partner-form-card">

                            <form onSubmit={handleSubmit}>

                                <div className="partner-form-heading">
                                    <h3>Partner Registration</h3>
                                    <p>Fields marked with * are required.</p>
                                </div>

                                <div className="partner-form-group">
                                    <label htmlFor="partner-name">
                                        Full Name *
                                    </label>

                                    <input
                                        type="text"
                                        id="partner-name"
                                        name="name"
                                        placeholder="Your Name"
                                        required
                                    />
                                </div>

                                <div className="partner-form-row">

                                    <div className="partner-form-group">
                                        <label htmlFor="partner-email">
                                            Email *
                                        </label>

                                        <input
                                            type="email"
                                            id="partner-email"
                                            name="email"
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>

                                    <div className="partner-form-group">
                                        <label htmlFor="partner-phone">
                                            Phone *
                                        </label>

                                        <input
                                            type="tel"
                                            id="partner-phone"
                                            name="phone"
                                            placeholder="+91..."
                                            pattern="[+]?[0-9 ]{10,15}"
                                            required
                                        />
                                    </div>

                                </div>

                                <div className="partner-form-group">
                                    <label htmlFor="partner-type">
                                        I am an... *
                                    </label>

                                    <select
                                        id="partner-type"
                                        name="partner_type"
                                        defaultValue=""
                                        required
                                    >
                                        <option value="" disabled>
                                            Select your category
                                        </option>

                                        <option value="individual">
                                            Individual
                                        </option>

                                        <option value="agency">
                                            Agency
                                        </option>

                                        <option value="team">
                                            Team / Workforce Provider
                                        </option>

                                        <option value="other">
                                            Other
                                        </option>
                                    </select>
                                </div>

                                <div className="partner-form-group">
                                    <label htmlFor="partner-message">
                                        Message (Optional)
                                    </label>

                                    <textarea
                                        id="partner-message"
                                        name="message"
                                        rows="4"
                                        placeholder="Tell us about yourself or your team..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="partner-submit-btn">
                                    Apply Now <span><ArrowRight size={18} aria-hidden="true" /></span>
                                </button>

                            </form>

                        </div>

                    </div>
                </div>
            </section>

            {/* EXISTING TRUST SECTION */}
            <TrustSection />

        </main>
    );
}

export default PartnerWithUs;
