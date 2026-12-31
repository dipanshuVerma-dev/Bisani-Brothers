
import React from 'react';
import {
    Phone,
    Mail,
    MapPin,
    ArrowRight,
    MessageCircle,
    Clock
} from 'lucide-react';

import TrustSection from './TrustSection';
import '../../css/Contact.css';

const faqs = [
    {
        question: 'Do you provide staffing for all industries?',
        answer: 'Yes, we specialize in FinTech, Sales, BFSI, Retail, and Operational staffing across various sectors.'
    },
    {
        question: 'How can I apply for a job?',
        answer: 'You can visit our Careers page or register as a Partner with Us if you are looking for flexible work.'
    },
    {
        question: 'Where are your offices located?',
        answer: 'We have offices in Mumbai, Delhi, and Lucknow, with operational teams across multiple states in India.'
    }
];

function Contact() {

    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        console.log(Object.fromEntries(formData.entries()));

        alert('Your enquiry form is ready. Connect it to the Laravel backend to submit enquiries.');
    };

    return (
        <main className="contact-page">

            {/* HERO SECTION */}
            <section className="contact-hero">
                <div className="contact-hero-overlay"></div>

                <div className="contact-container">
                    <div className="contact-hero-content">

                        <span className="contact-eyebrow">
                            CONTACT US
                        </span>

                        <h1>
                            Let's Start a
                            <span> Conversation.</span>
                        </h1>

                        <p>
                            Whether you need sales execution, workforce
                            staffing, or operational support, we are here
                            to help you grow.
                        </p>

                        <a href="#contact-form" className="contact-primary-btn">
                            Send a Message
                            <ArrowRight size={16} />
                        </a>

                    </div>
                </div>
            </section>

            {/* CONTACT INFORMATION AND FORM */}
            <section className="contact-main-section" id="contact-form">

                <div className="contact-container">

                    <div className="contact-main-grid">

                        {/* CONTACT INFORMATION */}
                        <div className="contact-info-panel">

                            <span className="contact-eyebrow">
                                CONTACT INFORMATION
                            </span>

                            <h2>Let's Connect</h2>

                            <p className="contact-info-description">
                                Fill up the form and our Team will get back
                                to you within 24 hours.
                            </p>

                            <div className="contact-details-list">

                                <a
                                    href="tel:+915224530208"
                                    className="contact-detail-item"
                                >
                                    <div className="contact-detail-icon">
                                        <Phone size={21} />
                                    </div>

                                    <div className="contact-detail-content">
                                        <span>Phone</span>
                                        <strong>+91 52 2453 0208</strong>
                                    </div>
                                </a>

                                <a
                                    href="mailto:contact@bisanibrother.com"
                                    className="contact-detail-item"
                                >
                                    <div className="contact-detail-icon">
                                        <Mail size={21} />
                                    </div>

                                    <div className="contact-detail-content">
                                        <span>Email</span>
                                        <strong>contact@bisanibrother.com</strong>
                                    </div>
                                </a>

                                <div className="contact-detail-item">
                                    <div className="contact-detail-icon">
                                        <MapPin size={21} />
                                    </div>

                                    <div className="contact-detail-content">
                                        <span>Headquarters</span>
                                        <strong>Mumbai, Gurugram and Lucknow</strong>
                                    </div>
                                </div>

                            </div>

                            <div className="contact-info-note">

                                <Clock size={21} />

                                <div>
                                    <h3>We're Here to Help</h3>
                                    <p>
                                        Share your requirements and our team
                                        will connect with you to discuss the
                                        next steps.
                                    </p>
                                </div>

                            </div>

                        </div>

                        {/* CONTACT FORM */}
                        <div className="contact-form-card">

                            <div className="contact-form-heading">

                                <span className="contact-eyebrow">
                                    GET IN TOUCH
                                </span>

                                <h2>Send us a Message</h2>

                                <p>
                                    We are here to answer any question you may have.
                                </p>

                            </div>

                            <form onSubmit={handleSubmit}>

                                <div className="contact-form-grid">

                                    <div className="contact-form-group">
                                        <label htmlFor="contact-name">
                                            Full Name *
                                        </label>

                                        <input
                                            type="text"
                                            id="contact-name"
                                            name="name"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>

                                    <div className="contact-form-group">
                                        <label htmlFor="contact-phone">
                                            Phone *
                                        </label>

                                        <input
                                            type="tel"
                                            id="contact-phone"
                                            name="phone"
                                            placeholder="+91 98765 43210"
                                            pattern="[+]?[0-9 ]{10,15}"
                                            required
                                        />
                                    </div>

                                    <div className="contact-form-group">
                                        <label htmlFor="contact-email">
                                            Email *
                                        </label>

                                        <input
                                            type="email"
                                            id="contact-email"
                                            name="email"
                                            placeholder="john@company.com"
                                            required
                                        />
                                    </div>

                                    <div className="contact-form-group">
                                        <label htmlFor="contact-subject">
                                            Requirement *
                                        </label>

                                        <select
                                            id="contact-subject"
                                            name="subject"
                                            defaultValue=""
                                            required
                                        >
                                            <option value="" disabled>
                                                Select Requirement
                                            </option>
                                            <option value="Sales & Growth Solutions">
                                                Sales & Growth Solutions
                                            </option>
                                            <option value="Survey & Market Research">
                                                Survey & Market Research
                                            </option>
                                            <option value="Staffing Solutions">
                                                Staffing Solutions
                                            </option>
                                            <option value="BTL & ATL Activation">
                                                BTL & ATL Activation
                                            </option>
                                            <option value="Lending & Collection">
                                                Lending & Collection
                                            </option>
                                            <option value="EV Infrastructure">
                                                EV Infrastructure
                                            </option>
                                            <option value="Partnership">
                                                Partnership
                                            </option>
                                            <option value="Other">
                                                Other
                                            </option>
                                        </select>
                                    </div>

                                    <div className="contact-form-group contact-form-full">
                                        <label htmlFor="contact-message">
                                            Message *
                                        </label>

                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            rows="5"
                                            placeholder="Tell us about your requirements..."
                                            required
                                        ></textarea>
                                    </div>

                                </div>

                                <button
                                    type="submit"
                                    className="contact-submit-btn"
                                >
                                    Submit Request
                                    <ArrowRight size={16} />
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </section>

            {/* FAQ SECTION */}
            <section className="contact-faq-section">
                <div className="contact-container">
                    <div className="contact-faq-grid">
                        <div className="contact-centered-heading">
                            <span className="contact-eyebrow">FAQ</span>
                            <h2>Frequently Asked Questions</h2>
                            <p>
                                Find answers to some common questions about
                                our services and operations.
                            </p>
                            <a href="/faqs" className="contact-faq-link">
                                View all FAQs <ArrowRight size={15} />
                            </a>
                        </div>

                        <div className="contact-faq-list">
                            {faqs.map((faq, index) => (
                                <details className="contact-faq-item" key={index}>
                                    <summary>
                                        {faq.question}
                                        <span>+</span>
                                    </summary>
                                    <p>{faq.answer}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* QUICK CONTACT CTA */}
            <section className="contact-cta-section">

                <div className="contact-container">

                    <div className="contact-cta-content">

                        <div className="contact-cta-text">

                            <span className="contact-eyebrow">
                                LET'S CONNECT
                            </span>

                            <h2>Need Immediate Assistance?</h2>

                            <p>
                                Connect with our team through your preferred
                                communication channel.
                            </p>

                        </div>

                        <div className="contact-cta-actions">

                            <a
                                href="https://wa.me/915224530208"
                                className="contact-cta-primary"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <MessageCircle size={17} />
                                Chat on WhatsApp
                            </a>

                            <a
                                href="mailto:contact@bisanibrother.com"
                                className="contact-cta-secondary"
                            >
                                <Mail size={17} />
                                Send an Email
                            </a>

                            <a
                                href="tel:+915224530208"
                                className="contact-cta-secondary"
                            >
                                <Phone size={17} />
                                Call Us Directly
                            </a>

                        </div>

                    </div>

                </div>

            </section>

            {/* TRUST SECTION */}
            <TrustSection />

        </main>
    );
}

export default Contact;
