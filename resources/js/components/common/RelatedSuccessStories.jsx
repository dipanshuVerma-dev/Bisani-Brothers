
import React from 'react';

import { ArrowRight, BriefcaseBusiness } from 'lucide-react';

import { caseStudies } from '../../data/caseStudies';

import '../../../css/components/related-success-stories.css';

function RelatedSuccessStories({ industrySlug }) {

    const relatedStories = caseStudies.filter((story) =>
        story.industries.includes(industrySlug)
    );

    if (relatedStories.length === 0) {
        return null;
    }

    return (
        <section className="related-stories-section">

            <div className="related-stories-container">

                <div className="related-stories-heading">

                    <span>OUR WORK IN ACTION</span>

                    <h2>Related Success Stories</h2>

                    <p>
                        Explore how we help businesses overcome
                        challenges and achieve measurable results.
                    </p>

                </div>

                <div className="related-stories-grid">

                    {relatedStories.map((story) => (

                        <article
                            className="related-story-card"
                            key={story.id}
                        >

                            <div className="related-story-top">

                                <div className="related-story-icon">
                                    <BriefcaseBusiness size={23} />
                                </div>

                                <span className="related-story-category">
                                    {story.category}
                                </span>

                            </div>

                            <h3>{story.title}</h3>

                            <p>{story.description}</p>

                            <a
                                href={`/case-studies/${story.slug}`}
                                className="related-story-link"
                            >
                                Read Case Study
                                <ArrowRight size={17} />
                            </a>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default RelatedSuccessStories;
