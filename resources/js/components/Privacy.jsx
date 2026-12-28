import React, { useEffect } from 'react';
import '../../css/privacy.css';

import {
    ShieldCheck,
    CalendarDays,
    UserRoundCheck,
    Mail,
    Building2,
    MapPin,
    Phone,
    Headset,
    ArrowRight,
    ExternalLink
} from 'lucide-react';

const privacySections = [
    {
        id: 'information',
        number: '01',
        title: 'Information We Collect',
        description: 'We collect information that helps us communicate with you and improve your experience.',
        content: (
            <ul>
                <li>Contact details such as name, email and phone number when you submit enquiry, career or partner forms.</li>
                <li>Resume files uploaded with job applications.</li>
                <li>Newsletter email addresses if you subscribe to our insights.</li>
                <li>Technical data such as browser type and pages visited through analytics cookies.</li>
            </ul>
        )
    },
    {
        id: 'usage',
        number: '02',
        title: 'How We Use Your Information',
        description: 'Your information helps us deliver better services and respond to your requests.',
        content: (
            <ul>
                <li>To respond to business enquiries and service requests.</li>
                <li>To process job and partner applications.</li>
                <li>To send business insights if you have subscribed to our newsletter.</li>
                <li>To improve our website and measure traffic through Google Analytics.</li>
            </ul>
        )
    },
    {
        id: 'sharing',
        number: '03',
        title: 'Data Sharing',
        description: 'We respect your trust and take care when handling your personal information.',
        content: (
            <p>
                We do not sell your personal data. Information may be shared
                only with our internal teams, trusted service providers, or
                when required by law.
            </p>
        )
    },
    {
        id: 'retention',
        number: '04',
        title: 'Data Retention',
        description: 'We retain information only for as long as it serves a legitimate purpose.',
        content: (
            <p>
                We retain enquiry and application data for as long as needed
                for recruitment, business communication or legal compliance.
                After that, the data is securely deleted or anonymized.
            </p>
        )
    },
    {
        id: 'rights',
        number: '05',
        title: 'Your Rights',
        description: 'You can contact us to exercise your rights regarding your personal information.',
        content: (
            <p>
                You may request access, correction or deletion of your
                personal data by emailing us at{' '}
                <a href="mailto:contact@bisanibrother.com">
                    contact@bisanibrother.com
                </a>.
            </p>
        )
    }
];

export default function Privacy() {
    useEffect(() => {
        document.title = 'Privacy Policy | Bisani Brothers';
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="privacy-page">

            {/* HERO SECTION */}
            <section className="privacy-hero">
                <div className="privacy-container">
                    <div className="privacy-hero-content">

                        <span className="privacy-eyebrow">
                            YOUR TRUST. OUR RESPONSIBILITY.
                        </span>

                        <h1>
                            Privacy <span>Policy</span>
                        </h1>

                        <p>
                            Your privacy matters to us. Discover how
                            Bisani Brothers collects, uses and protects
                            your personal information.
                        </p>

                        <div className="privacy-hero-meta">
                            <span>
                                <CalendarDays size={14} aria-hidden="true" />
                                Last updated: July 30, 2026
                            </span>

                            <span>
                                <ShieldCheck size={14} aria-hidden="true" />
                                Your data. Your rights.
                            </span>
                        </div>

                    </div>
                </div>
            </section>

            {/* INTRO SECTION */}
            <section className="privacy-main">
                <div className="privacy-container">

                    <div className="privacy-intro">
                        <div className="privacy-intro-icon">
                            <UserRoundCheck size={27} />
                        </div>

                        <div>
                            <span className="privacy-section-label">
                                PRIVACY & DATA PROTECTION
                            </span>

                            <h2>
                                Your Privacy Is Important to Us
                            </h2>

                            <p>
                                Bisani Brothers Private Limited (“we”, “us”,
                                “our”) respects your privacy. This policy
                                explains how we handle information when
                                you visit our website or submit forms.
                            </p>
                        </div>
                    </div>

                    {/* POLICY LAYOUT */}
                    <div className="privacy-layout">

                        {/* LEFT NAVIGATION */}
                        <aside className="privacy-sidebar">
                            <div className="privacy-sidebar-inner">

                                <span className="privacy-sidebar-label">
                                    ON THIS PAGE
                                </span>

                                <h3>Policy Overview</h3>

                                <nav className="privacy-navigation">
                                    {privacySections.map((section) => (
                                        <a
                                            href={`#${section.id}`}
                                            key={section.id}
                                        >
                                            <span>{section.number}</span>
                                            {section.title}
                                            <ArrowRight size={12} aria-hidden="true" />
                                        </a>
                                    ))}
                                </nav>

                                <div className="privacy-sidebar-help">
                                    <div className="privacy-help-icon">
                                        <Mail size={17} aria-hidden="true" />
                                    </div>

                                    <h4>Need Help?</h4>

                                    <p>
                                        Have questions about your personal data?
                                        Our team is here to help.
                                    </p>

                                    <a href="mailto:contact@bisanibrother.com">
                                        Contact Us
                                        <ExternalLink size={13} aria-hidden="true" />
                                    </a>
                                </div>

                            </div>
                        </aside>

                        {/* RIGHT CONTENT */}
                        <div className="privacy-policy-content">

                            <div className="privacy-content-heading">
                                <span className="privacy-section-label">
                                    UNDERSTANDING OUR POLICY
                                </span>

                                <h2>
                                    How We Handle Your Information
                                </h2>

                                <p>
                                    Please take a moment to understand our
                                    approach to collecting and protecting
                                    your information.
                                </p>
                            </div>

                            {privacySections.map((section) => (
                                <article
                                    className="privacy-policy-card"
                                    id={section.id}
                                    key={section.id}
                                >
                                    <div className="privacy-policy-number">
                                        {section.number}
                                    </div>

                                    <div className="privacy-policy-body">

                                        <h3>{section.title}</h3>

                                        <p className="privacy-description">
                                            {section.description}
                                        </p>

                                        <div className="privacy-policy-details">
                                            {section.content}
                                        </div>

                                    </div>
                                </article>
                            ))}

                            {/* CONTACT DETAILS */}
                            <section className="privacy-contact-card">

                                <div className="privacy-contact-top">
                                    <span className="privacy-contact-label">
                                        WE ARE HERE TO HELP
                                    </span>

                                    <div className="privacy-contact-icon">
                                        <Headset size={21} aria-hidden="true" />
                                    </div>

                                    <h2>
                                        Have Questions About Your Privacy?
                                    </h2>

                                    <p>
                                        If you have any questions or requests
                                        regarding your personal information,
                                        please get in touch with our team.
                                    </p>
                                </div>

                                <div className="privacy-contact-grid">

                                    <div className="privacy-contact-item">
                                        <div className="privacy-detail-icon">
                                            <Building2 size={16} aria-hidden="true" />
                                        </div>

                                        <div>
                                            <span>COMPANY</span>
                                            <p>Bisani Brothers Private Limited</p>
                                        </div>
                                    </div>

                                    <div className="privacy-contact-item">
                                        <div className="privacy-detail-icon">
                                            <MapPin size={16} aria-hidden="true" />
                                        </div>

                                        <div>
                                            <span>ADDRESS</span>
                                            <p>
                                                D-1012/13 Indira Nagar, Lucknow,
                                                Uttar Pradesh 226016, India.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="privacy-contact-item">
                                        <div className="privacy-detail-icon">
                                            <Mail size={17} aria-hidden="true" />
                                        </div>

                                        <div>
                                            <span>EMAIL ADDRESS</span>
                                            <a href="mailto:contact@bisanibrother.com">
                                                contact@bisanibrother.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="privacy-contact-item">
                                        <div className="privacy-detail-icon">
                                            <Phone size={16} aria-hidden="true" />
                                        </div>

                                        <div>
                                            <span>PHONE NUMBER</span>
                                            <a href="tel:+919793649177">
                                                +91 97936 49177
                                            </a>
                                        </div>
                                    </div>

                                </div>

                            </section>

                        </div>
                    </div>

                </div>
            </section>

        </main>
    );
}
