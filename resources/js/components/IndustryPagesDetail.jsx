
import React from 'react';

import {
    ArrowRight,
    CheckCircle2,
    Phone,
    Mail,
    MapPin,
    ChevronRight
} from 'lucide-react';

import Navbar from './Navbar';
import Footer from './Footer';
import TrustSection from './TrustSection';

import '../../css/industry-pages-detail.css';
import { caseStudies } from '../data/caseStudies';
import RelatedSuccessStories from './common/RelatedSuccessStories';

const industryDetails = {
    'fintech': {
        name: 'FinTech',
        heading: 'FinTech Execution Partner for Scale',
        subtitle:
            'Merchant onboarding, QR/POS rollout, lending sales & field collections across India.',
        overview:
            'FinTech companies need speed, compliance, and consistent on-ground quality. Bisani Brothers deploys trained field teams for merchant acquisition, soundbox/QR activation, lending sales, and EMI collections — with structured reporting and city-wise accountability.',
        deliverables: [
            'Merchant & QR onboarding at scale',
            'Partner-led distributor network activation',
            'Field sales for lending & credit products',
            'Multi-city rollout with daily MIS'
        ],
        services: [
            'Sales & Growth',
            'Lending & Collection',
            'Staffing Solutions',
            'Survey & Market Research'
        ],
        impact: [
            { value: '50+', label: 'Cities covered' },
            { value: '1000+', label: 'Field associates deployed' },
            { value: '3x', label: 'Avg. onboarding uplift' }
        ],
        stories: [
            {
                category: 'Sales & Growth',
                title: 'Scaling Merchant Onboarding Across Tier 2 Cities',
                description:
                    '3x increase in daily merchant activations, 40% reduction in onboarding turnaround time, and consistent quality across 8 cities within 90 days.'
            }
        ]
    },

    'bfsi-nbfc': {
        name: 'BFSI & NBFC',
        heading: 'BFSI & NBFC On-Ground Operations',
        subtitle:
            'Collection, sales, verification & workforce deployment for financial services.',
        overview:
            'NBFCs and BFSI brands rely on disciplined field operations for collections, loan origination, and customer verification. We provide deployment-ready teams with training, documentation support, and weekly performance reviews.',
        deliverables: [
            'Collection & recovery field teams',
            'Loan DSA and sales associate deployment',
            'Bulk hiring with onboarding & compliance',
            'Performance tracking & retention support'
        ],
        services: [
            'Lending & Collection',
            'Staffing Solutions',
            'Sales & Growth'
        ],
        impact: [
            { value: '200+', label: 'Executives deployed per project' },
            { value: '85%', label: 'Retention in Q1' },
            { value: '24h', label: 'Mobilization capability' }
        ],
        stories: [
            {
                category: 'Staffing Solutions',
                title: 'Bulk Field Hiring for NBFC Collection Operations',
                description:
                    '200+ executives deployed in 6 weeks, 85% retention in the first quarter, and measurable improvement in collection efficiency.'
            }
        ]
    },

    'retail': {
        name: 'Retail & Consumer',
        heading: 'Retail Activation & Field Sales',
        subtitle:
            'Shop-to-shop sales, retail audits, and brand visibility programs.',
        overview:
            'Consumer brands need feet-on-street to win shelf space and drive conversions. Bisani Brothers manages retail-focused sales teams, BTL activations, and market visibility programs with measurable daily output.',
        deliverables: [
            'Mobile & consumer electronics retail push',
            'In-store promoter deployment',
            'Retail audit & visibility tracking',
            'Launch campaigns & sampling drives'
        ],
        services: [
            'Sales & Growth',
            'BTL & ATL Activation',
            'Survey & Market Research'
        ],
        impact: [
            { value: '500+', label: 'Retail outlets/month' },
            { value: '15+', label: 'States operational' },
            { value: 'Daily', label: 'Field reporting' }
        ],
        stories: [
            {
                category: 'Survey & Market Research',
                title: 'On-Ground Market Research for Retail Expansion',
                description:
                    '30-location assessment completed in 3 weeks, actionable site shortlist delivered, and 22% improvement in new store performance vs prior expansion cycle benchmarks.'
            }
        ]
    },

    'ev-mobility': {
        name: 'EV & Green Mobility',
        heading: 'EV Infrastructure Rollout Support',
        subtitle:
            'Charging station site surveys, partner onboarding & field verification.',
        overview:
            'EV ecosystem players need reliable field teams for site identification, partner onboarding, and rollout execution. We support green mobility expansion with structured on-ground operations and reporting.',
        deliverables: [
            'Site survey & feasibility checks',
            'Partner/dealer onboarding programs',
            'Field verification & documentation',
            'Multi-city rollout coordination'
        ],
        services: [
            'EV Infrastructure',
            'Survey & Market Research',
            'Sales & Growth'
        ],
        impact: [
            { value: '100+', label: 'Sites surveyed' },
            { value: 'Pan-India', label: 'Coverage model' },
            { value: 'Fast', label: 'Mobilization' }
        ],
        stories: [
            {
                category: 'EV Infrastructure Support',
                title: 'EV Charging Network Rollout Across 5 States',
                description:
                    '180+ sites verified and onboarded in 4 months, 30% reduction in site rework, and improved coordination between field teams and installation partners.'
            }
        ]
    },

    'education': {
        name: 'Education & EdTech',
        heading: 'Education Sector Field Programs',
        subtitle:
            'Enrollment drives, campus outreach & survey programs.',
        overview:
            'Education providers expanding into new regions need trusted field partners for outreach, surveys, and localized activation. We deliver trained teams with clear KPIs and reporting.',
        deliverables: [
            'Institutional & campus outreach',
            'Enrollment & lead generation drives',
            'Market surveys & data collection',
            'Temporary promoter & associate hiring'
        ],
        services: [
            'Survey & Market Research',
            'BTL & ATL Activation',
            'Staffing Solutions'
        ],
        impact: [
            { value: 'Tier 2/3', label: 'City focus' },
            { value: 'Trained', label: 'Field teams' },
            { value: 'Verified', label: 'Data quality' }
        ],
        stories: []
    },

    // Telecom content is a custom draft because a dedicated
    // original detail page could not be verified.
    'telecom-digital-services': {
        name: 'Telecom & Digital Services',
        heading: 'Telecom & Digital Services Field Execution',
        subtitle:
            'SIM, recharge, device and digital service distribution at scale.',
        overview:
            'Telecom and digital service providers need reliable field teams to expand market reach, support customer acquisition, and improve distribution. Bisani Brothers can support these activities through structured field deployment and reporting.',
        deliverables: [
            'SIM and digital service promotion',
            'Recharge and product distribution support',
            'Retailer and channel partner onboarding',
            'Field sales and customer acquisition'
        ],
        services: [
            'Sales & Growth',
            'Staffing Solutions',
            'BTL & ATL Activation',
            'Survey & Market Research'
        ],
        impact: [
            { value: 'Pan-India', label: 'Deployment model' },
            { value: 'Trained', label: 'Field teams' },
            { value: 'Daily', label: 'Field reporting' }
        ],
        stories: []
    }
};

const IndustryDetail = ({ slug }) => {

    const industry = industryDetails[slug];

    if (!industry) {
        return (
            <>
                <div className="industry-not-found">
                    <h1>Industry Not Found</h1>
                    <p>The requested industry page does not exist.</p>
                    <a href="/industriesPage">
                        Back to Industries
                    </a>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="industry-detail-page">

                {/* HERO */}
                <section className="industry-detail-hero">
                    <div className="industry-detail-hero-overlay"></div>

                    <div className="industry-detail-container industry-detail-hero-content">

                        <div className="industry-breadcrumb">
                            <a href="/">Home</a>
                            <ChevronRight size={15} />
                            <a href="/industriesPage">Industries</a>
                            <ChevronRight size={15} />
                            <span>{industry.name}</span>
                        </div>

                        <span className="industry-detail-eyebrow">
                            INDUSTRIES WE SERVE
                        </span>

                        <h1>{industry.heading}</h1>

                        <p>{industry.subtitle}</p>

                        <a href="#industry-deliverables" className="industry-detail-hero-btn">
                            Explore Our Solutions
                            <ArrowRight size={18} />
                        </a>

                    </div>
                </section>

                {/* OVERVIEW */}
                <section className="industry-overview-section">
                    <div className="industry-detail-container industry-overview-grid">

                        <div className="industry-overview-heading">
                            <span>INDUSTRY OVERVIEW</span>
                            <h2>
                                Supporting {industry.name}
                                <br />
                                With On-Ground Execution
                            </h2>
                        </div>

                        <div className="industry-overview-content">
                            <p>{industry.overview}</p>

                            <a href="#industry-contact">
                                Talk to Our Team
                                <ArrowRight size={17} />
                            </a>
                        </div>

                    </div>
                </section>

                {/* WHAT WE DELIVER */}
                <section
                    className="industry-deliverables-section"
                    id="industry-deliverables"
                >
                    <div className="industry-detail-container">

                        <div className="industry-detail-section-heading">
                            <span>OUR CAPABILITIES</span>
                            <h2>What We Deliver</h2>
                            <p>
                                Practical execution solutions designed
                                around your industry requirements.
                            </p>
                        </div>

                        <div className="industry-deliverables-grid">
                            {industry.deliverables.map((item, index) => (
                                <div className="industry-deliverable-card" key={index}>
                                    <div className="industry-deliverable-icon">
                                        <CheckCircle2 size={22} />
                                    </div>
                                    <h3>{item}</h3>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* RELEVANT SERVICES */}
                <section className="industry-relevant-section">
                    <div className="industry-detail-container">

                        <div className="industry-detail-section-heading">
                            <span>HOW WE HELP</span>
                            <h2>Relevant Services</h2>
                        </div>

                        <div className="industry-services-list">
                            {industry.services.map((service, index) => (
                                <div className="industry-service-item" key={index}>
                                    <CheckCircle2 size={19} />
                                    <span>{service}</span>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* IMPACT */}
                <section className="industry-impact-section">
                    <div className="industry-detail-container">

                        <div className="industry-detail-section-heading">
                            <span>OUR PERFORMANCE</span>
                            <h2>Impact at a Glance</h2>
                        </div>

                        <div className="industry-impact-grid">
                            {industry.impact.map((item, index) => (
                                <div className="industry-impact-card" key={index}>
                                    <h3>{item.value}</h3>
                                    <p>{item.label}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* SUCCESS STORIES */}
                {/* {industry.stories.length > 0 && (
                    <section className="industry-stories-section">
                        <div className="industry-detail-container">

                            <div className="industry-detail-section-heading">
                                <span>OUR WORK IN ACTION</span>
                                <h2>Related Success Stories</h2>
                            </div>

                            <div className="industry-stories-grid">
                                {industry.stories.map((story, index) => (
                                    <article className="industry-story-card" key={index}>
                                        <span>{story.category}</span>
                                        <h3>{story.title}</h3>
                                        <p>{story.description}</p>
                                        <a href="/case-studies">
                                            View all case studies
                                            <ArrowRight size={17} />
                                        </a>
                                    </article>
                                ))}
                            </div>

                        </div>
                    </section>
                )} */}

                {/* RELATED SUCCESS STORIES */}

                <RelatedSuccessStories industrySlug={slug} />

                {/* CONTACT */}
                <section
                    className="industry-detail-contact"
                    id="industry-contact"
                >
                    <div className="industry-detail-container industry-detail-contact-inner">

                        <div>
                            <span>LET'S DISCUSS YOUR REQUIREMENTS</span>
                            <h2>Ready to Scale Your {industry.name} Operations?</h2>
                            <p>
                                Connect with our team to discuss your project
                                requirements and execution needs.
                            </p>
                        </div>

                        <div className="industry-detail-contact-links">
                            <a href="tel:+915224530208">
                                <Phone size={18} />
                                +91-522-4530208
                            </a>

                            <a href="mailto:contact@bisanibrother.com">
                                <Mail size={18} />
                                contact@bisanibrother.com
                            </a>

                            <span>
                                <MapPin size={18} />
                                Lucknow, Mumbai & Gurugram
                            </span>
                        </div>

                        <a href="/contact" className="industry-detail-contact-btn">
                            Talk to Our Team
                            <ArrowRight size={18} />
                        </a>

                    </div>
                </section>

                <TrustSection />

            </main>

            <Footer />
        </>
    );
};

export default IndustryDetail;
