import React from 'react';
import { ArrowLeft, ArrowRight, BriefcaseBusiness, CheckCircle2 } from 'lucide-react';
import '../../css/case-study-detail.css';

const industryNames = {
    fintech: 'FinTech',
    'bfsi-nbfc': 'BFSI & NBFC',
    retail: 'Retail',
    'ev-mobility': 'EV Mobility'
};

function CaseStudyDetail({ caseStudy }) {
    if (!caseStudy) {
        return (
            <main className="case-study-not-found">
                <span>CASE STUDY</span>
                <h1>We could not find that case study.</h1>
                <p>It may have moved, or the link may be incorrect.</p>
                <a href="/industriesPage"><ArrowLeft size={17} /> Browse industries</a>
            </main>
        );
    }

    const industries = caseStudy.industries.map((slug) => industryNames[slug] || slug);

    return (
        <main className="case-study-page">
            <section className="case-study-hero">
                <div className="case-study-container">
                    <a className="case-study-back" href={`/industries/${caseStudy.industries[0]}`}>
                        <ArrowLeft size={17} aria-hidden="true" /> Back to industry
                    </a>
                    <div className="case-study-hero-grid">
                        <div className="case-study-hero-copy">
                            <span className="case-study-eyebrow">{caseStudy.category}</span>
                            <h1>{caseStudy.title}</h1>
                        </div>
                        <aside className="case-study-summary" aria-label="Case study details">
                            <div className="case-study-summary-icon"><BriefcaseBusiness size={24} /></div>
                            <span className="case-study-summary-label">ENGAGEMENT</span>
                            <h2>{caseStudy.category}</h2>
                            <div className="case-study-industry-list">
                                {industries.map((industry) => (
                                    <span key={industry}><CheckCircle2 size={16} />{industry}</span>
                                ))}
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="case-study-outcome-section">
                <div className="case-study-container">
                    <div className="case-study-outcome-card">
                        <div>
                            <span className="case-study-section-label">CASE STUDY OUTCOME</span>
                            <h2>Measurable delivery, built around the client’s needs.</h2>
                        </div>
                    
                        <p>{caseStudy.description}</p>
                    </div>
                    <div className="case-study-cta">
                        <div>
                            <h2>Planning a similar project?</h2>
                            <p>Talk with our team about your project and execution requirements.</p>
                        </div>
                        <a href="/contact">Discuss your project <ArrowRight size={17} /></a>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default CaseStudyDetail;