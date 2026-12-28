import React, { useEffect } from 'react';
import {
    FileText,
    CalendarDays,
    Globe2,
    Handshake,
    Copyright,
    BriefcaseBusiness,
    Scale,
    Mail,
    Phone,
    MessageCircle,
    ArrowRight,
    ExternalLink,
    ShieldCheck
} from 'lucide-react';

import '../../css/terms.css';

const termsSections = [
    {
        id: 'website-use',
        number: '01',
        title: 'Use of Website',
        description: 'Guidelines for accessing and using the Bisani Brothers website.',
        icon: Globe2,
        content: (
            <p>
                This site provides information about our business services, careers,
                and insights. You may not misuse the site, attempt unauthorized access,
                or submit false information through forms.
            </p>
        )
    },
    {
        id: 'services-enquiries',
        number: '02',
        title: 'Services & Enquiries',
        description: 'How website information and business enquiries should be understood.',
        icon: Handshake,
        content: (
            <p>
                Content on this website is for general information. Formal engagements
                require signed agreements. Submitting an enquiry does not create a
                binding contract until both parties agree in writing.
            </p>
        )
    },
    {
        id: 'intellectual-property',
        number: '03',
        title: 'Intellectual Property',
        description: 'Ownership and permitted use of website content and materials.',
        icon: Copyright,
        content: (
            <p>
                All logos, text, images, and materials on this site are owned by
                Bisani Brothers or used with permission. Reproduction without written
                consent is prohibited.
            </p>
        )
    },
    {
        id: 'careers-applications',
        number: '04',
        title: 'Careers & Applications',
        description: 'Important information for candidates applying through our website.',
        icon: BriefcaseBusiness,
        content: (
            <p>
                Job listings are subject to change. Submitting an application does not
                guarantee employment. You confirm that information and documents you
                provide are accurate.
            </p>
        )
    },
    {
        id: 'limitation-liability',
        number: '05',
        title: 'Limitation of Liability',
        description: 'The scope of responsibility associated with website information and use.',
        icon: ShieldCheck,
        content: (
            <p>
                We strive for accuracy but do not warrant that all content is complete
                or error-free. We are not liable for indirect damages arising from use
                of this website.
            </p>
        )
    },
    {
        id: 'governing-law',
        number: '06',
        title: 'Governing Law',
        description: 'Applicable law and jurisdiction for these terms.',
        icon: Scale,
        content: (
            <p>
                These terms are governed by the laws of India. Disputes shall be
                subject to the jurisdiction of courts in Lucknow, Uttar Pradesh.
            </p>
        )
    }
];

export default function Terms() {
    useEffect(() => {
        document.title = 'Terms of Service | Bisani Brothers';
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="terms-page">
            <section className="terms-hero">
                <div className="terms-container">
                    <div className="terms-hero-content">
                        <span className="terms-eyebrow">CLEAR GUIDELINES. STRONG PARTNERSHIPS.</span>
                        <h1>Terms of <span>Service</span></h1>
                        <p>
                            Please read these terms carefully to understand the conditions
                            that apply when you access and use the Bisani Brothers website.
                        </p>

                        <div className="terms-hero-meta">
                            <span><CalendarDays size={15} /> Last updated: December 28, 2026</span>
                            <span><FileText size={15} /> Website terms & conditions</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="terms-main">
                <div className="terms-container">
                    <div className="terms-intro">
                        <div className="terms-intro-icon">
                            <FileText size={28} />
                        </div>
                        <div>
                            <span className="terms-section-label">TERMS & CONDITIONS</span>
                            <h2>Our Terms, Explained Clearly</h2>
                            <p>
                                By accessing this website operated by Bisani Brothers Private
                                Limited, you agree to these Terms of Service. These terms
                                explain the basic conditions for using our website and
                                submitting information through it.
                            </p>
                        </div>
                    </div>

                    <div className="terms-layout">
                        <aside className="terms-sidebar">
                            <div className="terms-sidebar-inner">
                                <span className="terms-sidebar-label">ON THIS PAGE</span>
                                <h3>Terms Overview</h3>

                                <nav className="terms-navigation" aria-label="Terms sections">
                                    {termsSections.map((section) => (
                                        <a href={`#${section.id}`} key={section.id}>
                                            <span>{section.number}</span>
                                            {section.title}
                                            <ArrowRight size={13} />
                                        </a>
                                    ))}
                                    <a href="#contact">
                                        <span>07</span>
                                        Contact
                                        <ArrowRight size={13} />
                                    </a>
                                </nav>

                                <div className="terms-sidebar-help">
                                    <div className="terms-help-icon"><Mail size={19} /></div>
                                    <h4>Need Clarification?</h4>
                                    <p>If you have questions about these terms, get in touch with our team.</p>
                                    <a href="mailto:contact@bisanibrother.com">
                                        Contact Us <ExternalLink size={13} />
                                    </a>
                                </div>
                            </div>
                        </aside>

                        <div className="terms-content">
                            <div className="terms-content-heading">
                                <span className="terms-section-label">PLEASE READ CAREFULLY</span>
                                <h2>Terms That Govern Website Use</h2>
                                <p>
                                    The following sections describe the conditions that apply
                                    to visitors, applicants, and people making business enquiries.
                                </p>
                            </div>

                            {termsSections.map((section) => {
                                const SectionIcon = section.icon;

                                return (
                                    <article className="terms-card" id={section.id} key={section.id}>
                                        <div className="terms-card-number">{section.number}</div>
                                        <div className="terms-card-body">
                                            <div className="terms-card-title">
                                                <span className="terms-card-icon"><SectionIcon size={19} /></span>
                                                <h3>{section.title}</h3>
                                            </div>
                                            <p className="terms-description">{section.description}</p>
                                            <div className="terms-card-details">{section.content}</div>
                                        </div>
                                    </article>
                                );
                            })}

                            <section className="terms-contact-card" id="contact">
                                <div className="terms-contact-top">
                                    <span className="terms-contact-label">WE ARE HERE TO HELP</span>
                                    <div className="terms-contact-icon"><MessageCircle size={23} /></div>
                                    <h2>Questions About These Terms?</h2>
                                    <p>
                                        If you need clarification about any part of these Terms
                                        of Service, please contact Bisani Brothers.
                                    </p>
                                </div>

                                <div className="terms-contact-grid">
                                    <div className="terms-contact-item">
                                        <div className="terms-detail-icon"><Mail size={17} /></div>
                                        <div>
                                            <span>EMAIL ADDRESS</span>
                                            <a href="mailto:contact@bisanibrother.com">contact@bisanibrother.com</a>
                                        </div>
                                    </div>
                                    <div className="terms-contact-item">
                                        <div className="terms-detail-icon"><Phone size={17} /></div>
                                        <div>
                                            <span>PHONE NUMBER</span>
                                            <a href="tel:+915224530208">+91-522-4530208</a>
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
