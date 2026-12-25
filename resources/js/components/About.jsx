
import React from 'react';
import TrustSection from './TrustSection';
import '../../css/about.css';

export default function About() {
    return (
        <main className="about-page">

            {/* HERO SECTION */}
            <section className="about-hero">
                <div className="about-hero-overlay"></div>

                <div className="about-container">
                    <div className="about-hero-content">
                        <h1>
                            <span>Get the Taste of</span>
                            Your Own Business
                        </h1>

                        <p>
                            Driven by ownership, accountability,
                            and long-term partnerships.
                        </p>

                        <a href="#about-company" className="about-hero-btn">
                            Know More About Us
                            <span>→</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* COMPANY INTRODUCTION */}
            <section className="about-company-section" id="about-company">
                <div className="about-container">
                    <div className="about-company-grid">

                        <div className="about-company-heading">
                            <span className="about-eyebrow">WHO WE ARE</span>
                            <h2>
                                Growing Together,
                                <span>Building What Matters.</span>
                            </h2>
                            <div className="about-heading-line"></div>
                        </div>

                        <div className="about-company-content">
                            <p>
                                Bisani Brothers Private Limited is built on
                                one simple idea: to grow together. We partner
                                with businesses to help them scale, as well
                                as with individuals and agencies that bring
                                dedication, energy, and expertise to every
                                project.
                            </p>

                            <p>
                                Whether it's merchant onboarding, surveys,
                                lending, or on-ground activation, our work
                                is driven by creating meaningful impact and
                                tangible growth — for our clients and for
                                every person who associates with us.
                            </p>

                            <p>
                                We don't just execute services; we become
                                an extension of your business, aligning with
                                your goals and sharing in the journey of growth.
                            </p>
                        </div>

                    </div>

                    {/* VISION AND MISSION */}
                    <div className="about-purpose-grid">

                        <div className="about-purpose-card">
                            <div className="about-purpose-number">01</div>
                            <span className="about-eyebrow">OUR VISION</span>
                            <h3>Vision</h3>
                            <p>
                                To build a scalable ecosystem where businesses
                                and people grow together.
                            </p>
                        </div>

                        <div className="about-purpose-card">
                            <div className="about-purpose-number">02</div>
                            <span className="about-eyebrow">OUR MISSION</span>
                            <h3>Mission</h3>
                            <p>
                                To enable growth through ownership,
                                execution, and opportunity.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* OUR STORY */}
            <section className="about-story-section">
                <div className="about-container">
                    <div className="about-story-grid">

                        <div className="about-story-visual">
                            <div className="about-story-image">
                                <img
                                    src="/images/bg/about_bg.webp"
                                    alt="Bisani Brothers business journey"
                                />
                            </div>

                            <div className="about-story-experience">
                                <strong>2,100+</strong>
                                <span>People Engaged</span>
                            </div>
                        </div>

                        <div className="about-story-content">
                            <span className="about-eyebrow">OUR JOURNEY</span>
                            <h2>Our Story<span>!</span></h2>

                            <p>
                                Bisani Brothers was shaped by a moment that
                                redefined purpose. After a life-altering
                                experience, our founder, Mr. Ashish Bisani,
                                set out to create something that goes beyond
                                business — a platform that creates opportunity,
                                employment, and growth.
                            </p>

                            <p>
                                What began as a vision to give back evolved
                                into an ecosystem where individuals and
                                companies grow together.
                            </p>

                            <p>
                                Over the years, we've enabled 2,100+ people
                                across tier-one and tier-two cities to build
                                sustainable livelihoods while contributing
                                to real business outcomes.
                            </p>

                            <p>
                                At Bisani Brothers, growth isn't transactional;
                                it's collaborative. When our partners grow,
                                our people grow, and together, we build
                                something that lasts.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="about-cta-section">
                <div className="about-container">
                    <div className="about-cta-content">
                        <span className="about-eyebrow">LET'S GROW TOGETHER</span>

                        <h2>Let's Build What's Next</h2>

                        <p>
                            If you're looking to partner with a team that
                            values ownership, execution, and long-term
                            thinking, we'd be glad to start a conversation.
                        </p>

                        <div className="about-cta-buttons">
                            <a href="/partner-with-us" className="about-cta-primary">
                                Partner With Us <span>→</span>
                            </a>

                            <a href="/careers" className="about-cta-secondary">
                                Join Our Team <span>→</span>
                            </a>
                        </div>

                        <div className="about-contact-options">
                            <a href="mailto:contact@bisanibrother.com">
                                <span>✉</span>
                                <div>
                                    <small>Send an Email</small>
                                    <strong>contact@bisanibrother.com</strong>
                                </div>
                            </a>

                            <a href="tel:+915224530208">
                                <span>☎</span>
                                <div>
                                    <small>Call Us Directly</small>
                                    <strong>+91-522-4530208</strong>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* EXPERIENCE, EXPERTISE AND TRUST */}
            <TrustSection />

        </main>
    );
}
