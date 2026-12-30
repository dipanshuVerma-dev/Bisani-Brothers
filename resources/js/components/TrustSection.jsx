
import React, { useEffect, useRef, useState } from 'react';
import {
    FiTrendingUp,
    FiUsers,
    FiAward,
    FiShield
} from 'react-icons/fi';

import '../../css/TrustSection.css';
import { ArrowUpRight } from 'lucide-react';

const trustItems = [
    {
        number: '01',
        title: 'Experience',
        icon: FiTrendingUp,
        description:
            '10+ years of field execution across FinTech, BFSI, retail, and allied sectors. 150+ client engagements, 400,000+ retail outlets mapped, and 2,100+ professionals deployed nationwide — with outcomes you can review through case studies and structured MIS reporting.'
    },
    {
        number: '02',
        title: 'Expertise',
        icon: FiUsers,
        description:
            'Our teams deliver Sales And Service Support, Staffing Services, Feet on Street Services, Gig Services, Third Party Payroll Services, BTL ATL Field Force Services, Brand Promotion Activity, B2B and B2C Services, EV Support Services, Verification Services, and Financial Services Provider support — as integrated offline and online services.'
    },
    {
        number: '03',
        title: 'Authoritativeness',
        icon: FiAward,
        description:
            'Bisani Brothers Private Limited is headquartered in Lucknow with operations in Mumbai and Gurugram. Founded by Mr. Ashish Bisani, we work as an extension of client sales and operations teams with documented processes, compliance-led execution, and transparent reporting.'
    },
    {
        number: '04',
        title: 'Trustworthiness',
        icon: FiShield,
        description:
            'Registered company identity, published privacy and terms policies, verified contact channels (+91-522-4530208, contact@bisanibrother.com), and ethical field protocols support confident, long-term partnerships.'
    }
];

export default function TrustSection() {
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
            { threshold: 0.15 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            className={`trust-section ${visible ? 'show' : ''}`}
            ref={sectionRef}
        >
            <div className="trust-container">

                <div className="trust-heading">
                    <div className="trust-heading-left">
                        <span className="trust-tag">
                            WHY BISANI BROTHERS
                        </span>

                        <h2>
                            Experience, Expertise
                            <span> & Trust</span>
                        </h2>
                    </div>

                    <p>
                        A registered pan-India offline service provider
                        with a measurable on-ground track record.
                        We combine experience, skilled teams and
                        transparent operations to deliver growth.
                    </p>
                </div>

                <div className="trust-grid">
                    {trustItems.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                className="trust-card"
                                key={item.number}
                                style={{ '--card-index': index }}
                            >
                                <div className="trust-card-top">
                                    <div className="trust-icon">
                                        <Icon size={27} />
                                    </div>

                                    <span className="trust-number">
                                        {item.number}
                                    </span>
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                                <div className="trust-card-line"></div>
                            </div>
                        );
                    })}
                </div>

                <div className="trust-links">
                    <a href="/sales-growth">
                        Explore our services <span><ArrowUpRight size={17} aria-hidden="true" /></span>
                    </a>

                    <a href="/case-studies">
                        View case studies <span><ArrowUpRight size={17} aria-hidden="true" /></span>
                    </a>

                    <a href="/contact">
                        Contact our team <span><ArrowUpRight size={17} aria-hidden="true" /></span>
                    </a>
                </div>

            </div>
        </section>
    );
}
