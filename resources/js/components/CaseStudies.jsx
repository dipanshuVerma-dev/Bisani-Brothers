
import React, { useMemo, useState } from 'react';
import { ArrowRight, BriefcaseBusiness } from 'lucide-react';

import { caseStudies } from '../data/caseStudies';
import '../../css/case-studies.css';

const filters = [
    { label: 'All Stories', value: 'all' },
    { label: 'FinTech', value: 'fintech' },
    { label: 'BFSI / NBFC', value: 'bfsi-nbfc' },
];

const publishedSlugs = [
    'scaling-merchant-onboarding-tier-2-cities',
    'bulk-field-hiring-nbfc-collection',
];

function CaseStudies() {
    const [activeFilter, setActiveFilter] = useState('all');

    // Only show the two currently verified case studies.
    const publishedStories = useMemo(
        () => caseStudies.filter((story) => publishedSlugs.includes(story.slug)),
        []
    );

    const filteredStories = publishedStories.filter((story) => {
        if (activeFilter === 'all') return true;
        return story.industries.includes(activeFilter);
    });

    const getCategory = (story) => {
        if (story.industries.includes('fintech')) return 'FinTech';
        if (story.industries.includes('bfsi-nbfc')) return 'BFSI / NBFC';
        return story.category;
    };

    return (
        <main className="case-studies-page">

            {/* HERO */}
            <section className="case-studies-hero">
                <div className="case-studies-container">
                    <span className="case-studies-eyebrow">
                        OUR WORK IN ACTION
                    </span>

                    <h1>Client Success Stories</h1>

                    <p>
                        Real outcomes from sales execution, staffing, and
                        field operations across India.
                    </p>

                    <div className="case-studiwes-hero-line"></div>
                </div>
            </section>

            {/* CASE STUDIES */}
            <section className="case-studies-section">
                <div className="case-studies-container">

                    <div className="case-studies-heading">
                        <div>
                            <span>PROVEN RESULTS</span>
                            <h2>Stories That Reflect Our Work</h2>
                            <p>
                                Explore how our teams support business growth
                                through structured execution and field operations.
                            </p>
                        </div>

                        <span className="case-studies-count">
                            {filteredStories.length} Stories
                        </span>
                    </div>

                    {/* FILTERS */}
                    <div className="case-studies-filters" aria-label="Filter case studies">
                        {filters.map((filter) => (
                            <button
                                type="button"
                                key={filter.value}
                                className={
                                    activeFilter === filter.value ? 'active' : ''
                                }
                                onClick={() => setActiveFilter(filter.value)}
                                aria-pressed={activeFilter === filter.value}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>

                    {/* CARDS */}
                    {filteredStories.length > 0 ? (
                        <div className="case-studies-grid">
                            {filteredStories.map((story) => (
                                <article
                                    className="case-studies-card"
                                    key={story.id}
                                >
                                    <div className="case-studies-card-top">
                                        <div className="case-studies-card-icon">
                                            <BriefcaseBusiness size={24} />
                                        </div>

                                        <span className="case-studies-category">
                                            {getCategory(story)}
                                        </span>
                                    </div>

                                    <h3>{story.title}</h3>

                                    <p>{story.description}</p>

                                    <a
                                        href={`/case-studies/${story.slug}`}
                                        className="case-studies-read-link"
                                    >
                                        Read Case Study
                                        <ArrowRight size={17} />
                                    </a>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="case-studies-empty">
                            <h3>No stories available</h3>
                            <p>
                                There are currently no published stories in this category.
                            </p>
                        </div>
                    )}

                </div>
            </section>

            {/* CONTACT CTA */}
            <section className="case-studies-contact">
                <div className="case-studies-container case-studies-contact-inner">
                    <div>
                        <span>LET'S WORK TOGETHER</span>
                        <h2>Planning a Similar Project?</h2>
                        <p>
                            Talk with our team about your business requirements
                            and field execution needs.
                        </p>
                    </div>

                    <a href="/contact">
                        Discuss Your Project
                        <ArrowRight size={18} />
                    </a>
                </div>
            </section>

        </main>
    );
}

export default CaseStudies;
