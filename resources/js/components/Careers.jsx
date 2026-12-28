
import React, { useState } from 'react';
import '../../css/careers.css';

import {
    FaArrowRight,
    FaBriefcase,
    FaMapMarkerAlt,
    FaClock,
    FaHandshake,
    FaGraduationCap,
    FaChartLine,
    FaBuilding,
    FaUsers,
    FaTimes,
    FaUpload
} from 'react-icons/fa';

const jobs = [
    {
        id: 1,
        title: 'Area Sales Manager – Software Sales',
        location: 'Lucknow',
        type: 'Full-time',
        posted: 'Nov 18',
        description: 'Lead sales activities, develop business relationships and drive software sales growth.'
    },
    {
        id: 2,
        title: 'Business Development Executive',
        location: 'Patna',
        type: 'Full-time',
        posted: 'Mar 03',
        description: 'Identify business opportunities, connect with potential clients and support business growth.'
    },
    {
        id: 3,
        title: 'Business Development Executive',
        location: 'Begusarai',
        type: 'Full-time',
        posted: 'Mar 03',
        description: 'Build client relationships and contribute to business development activities.'
    },
    {
        id: 4,
        title: 'Automobile Sales Executive',
        location: 'Delhi',
        type: 'Full-time',
        posted: 'Mar 03',
        description: 'Support automobile sales operations and customer acquisition.'
    },
    {
        id: 5,
        title: 'Automobile Sales Executive',
        location: 'Chennai',
        type: 'Full-time',
        posted: 'Mar 03',
        description: 'Drive sales performance and maintain customer relationships.'
    },
    {
        id: 6,
        title: 'Telesales',
        location: 'Lucknow',
        type: 'Full-time',
        posted: 'Mar 03',
        description: 'Connect with prospective customers and generate business leads.'
    },
    {
        id: 7,
        title: 'Credit Card Sales',
        location: 'Lucknow',
        type: 'Full-time',
        posted: 'Feb 12',
        description: 'Promote credit card products and assist customers through the sales process.'
    },
    {
        id: 8,
        title: 'Sales & Collection Executive',
        location: 'Lucknow',
        type: 'Full-time',
        posted: 'Jan 06',
        description: 'Manage customer interactions, sales activities and collection operations.'
    },
    {
        id: 9,
        title: 'Team Leader',
        location: 'Lucknow',
        type: 'Full-time',
        posted: 'Jan 06',
        description: 'Manage team performance, coordinate operations and achieve business targets.'
    }
];

const benefits = [
    {
        icon: FaBuilding,
        title: 'Multi-Industry Exposure',
        description: 'Work across FinTech, Retail, Education and other business sectors.'
    },
    {
        icon: FaGraduationCap,
        title: 'Learning Support',
        description: 'Continuous development and training support to improve your skills.'
    },
    {
        icon: FaChartLine,
        title: 'Performance Driven',
        description: 'A work environment that values ownership, accountability and execution.'
    },
    {
        icon: FaUsers,
        title: 'Fast Growth',
        description: 'Opportunities to grow alongside expanding projects and teams.'
    }
];

export default function Careers() {
    const [selectedJob, setSelectedJob] = useState('');
    const [showApplication, setShowApplication] = useState(false);

    const scrollToOpenings = () => {
        document.getElementById('career-openings')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };

    const openApplication = (job = '') => {
        setSelectedJob(job);
        setShowApplication(true);
    };

    const closeApplication = () => {
        setShowApplication(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Laravel API integration will be added here.
        alert('Application form frontend is ready. Backend integration is pending.');
    };

    return (
        <main className="careers-page">

            {/* HERO SECTION */}
            <section className="careers-hero">
                <div className="careers-hero-overlay"></div>

                <div className="careers-container careers-hero-container">
                    <div className="careers-hero-content">

                        <h1>
                            Build your career.
                            <span>Grow at your pace.</span>
                        </h1>

                        <p>
                            Make an impact. Join a team that values execution,
                            ownership, and growth.
                        </p>

                        <button
                            type="button"
                            className="careers-hero-btn"
                            onClick={scrollToOpenings}
                        >
                            View Openings
                            <FaArrowRight />
                        </button>

                    </div>
                </div>
            </section>

            {/* WORK WITH US */}
            <section className="careers-intro-section">
                <div className="careers-container">

                    <div className="careers-intro-grid">

                        {/* LEFT CONTENT */}
                        <div className="careers-intro-heading">
                            <span className="careers-eyebrow">
                                WORK WITH US
                            </span>

                            <h2>
                                Build Your Future.
                                <span>Make an Impact.</span>
                            </h2>

                            <div className="careers-heading-line"></div>

                            <p className="careers-heading-caption">
                                Your talent. Your ideas. Your opportunity to grow.
                            </p>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="careers-intro-content">

                            <p>
                                At <strong>Bisani Brothers Private Limited</strong>,
                                we believe that people are the foundation of
                                meaningful business growth. We create opportunities
                                for individuals who are ready to learn, take
                                responsibility, and make a difference.
                            </p>

                            <p>
                                Whether you are an experienced professional or
                                starting your career, we encourage you to explore
                                opportunities across our diverse business sectors.
                                Work with teams, develop your skills, and contribute
                                to projects that create real business value.
                            </p>

                            <div className="careers-values-box">
                                <h3>What We Value</h3>

                                <div className="careers-values-grid">
                                    <div>
                                        <FaHandshake />
                                        <span>Integrity & Trust</span>
                                    </div>

                                    <div>
                                        <FaChartLine />
                                        <span>Continuous Growth</span>
                                    </div>

                                    <div>
                                        <FaUsers />
                                        <span>Team Collaboration</span>
                                    </div>

                                    <div>
                                        <FaGraduationCap />
                                        <span>Learning & Development</span>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>

                    {/* BENEFITS */}
                    <div className="careers-benefits-heading">
                        <span className="careers-eyebrow">WHY JOIN US</span>
                        <h2>Grow With Opportunities</h2>
                        <p>
                            Discover an environment that encourages learning,
                            responsibility, and professional development.
                        </p>
                    </div>

                    <div className="careers-benefits-grid">
                        {benefits.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div className="careers-benefit-card" key={item.title}>

                                    <div className="careers-benefit-icon">
                                        <Icon />
                                    </div>

                                    <h3>{item.title}</h3>

                                    <p>{item.description}</p>

                                    <span className="careers-benefit-number">
                                        0{index + 1}
                                    </span>

                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* CURRENT OPENINGS */}
            <section className="careers-openings-section" id="career-openings">
                <div className="careers-container">

                    <div className="careers-section-heading">
                        <span className="careers-eyebrow">
                            JOIN OUR TEAM
                        </span>

                        <h2>Current Openings</h2>

                        <p>
                            Explore opportunities and find the role
                            that matches your skills and ambitions.
                        </p>
                    </div>

                    <div className="careers-jobs-grid">
                        {jobs.map((job) => (
                            <article className="careers-job-card" key={job.id}>

                                <div className="careers-job-top">
                                    <div className="careers-job-icon">
                                        <FaBriefcase />
                                    </div>

                                    <span className="careers-job-type">
                                        {job.type}
                                    </span>
                                </div>

                                <h3>{job.title}</h3>

                                <p className="careers-job-description">
                                    {job.description}
                                </p>

                                <div className="careers-job-meta">
                                    <span>
                                        <FaMapMarkerAlt />
                                        {job.location}
                                    </span>

                                    <span>
                                        <FaClock />
                                        Posted: {job.posted}
                                    </span>
                                </div>

                                <div className="careers-job-actions">
                                    <button
                                        type="button"
                                        onClick={() => openApplication(job.title)}
                                        className="careers-job-apply"
                                    >
                                        Apply Now <FaArrowRight />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => openApplication(job.title)}
                                        className="careers-job-details"
                                    >
                                        View Details
                                    </button>
                                </div>

                            </article>
                        ))}
                    </div>

                </div>
            </section>

            {/* GENERAL APPLICATION CTA */}
            <section className="careers-cta-section">
                <div className="careers-container">

                    <div className="careers-cta-content">

                        <div className="careers-cta-icon">
                            <FaHandshake />
                        </div>

                        <span className="careers-eyebrow">
                            YOUR NEXT OPPORTUNITY STARTS HERE
                        </span>

                        <h2>Interested in Working With Us?</h2>

                        <p>
                            If you're motivated and ready to grow with a
                            fast-expanding organization, we'd love to hear
                            from you.
                        </p>

                        <p className="careers-cta-email">
                            Email your details to
                            {' '}
                            <a href="mailto:hr@bisanibrother.com">
                                hr@bisanibrother.com
                            </a>
                        </p>

                        <small>
                            Please mention the role you are applying for
                            in the subject line.
                        </small>

                        <button
                            type="button"
                            className="careers-apply-btn"
                            onClick={() => openApplication()}
                        >
                            Apply Now <FaArrowRight />
                        </button>

                    </div>

                </div>
            </section>

            {/* APPLICATION MODAL */}
            {showApplication && (
                <div
                    className="careers-modal-overlay"
                    onClick={closeApplication}
                >
                    <div
                        className="careers-application-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            type="button"
                            className="careers-modal-close"
                            onClick={closeApplication}
                            aria-label="Close application form"
                        >
                            <FaTimes />
                        </button>

                        <div className="careers-modal-heading">
                            <span className="careers-eyebrow">
                                JOIN BISANI BROTHERS
                            </span>

                            <h2>Apply Now</h2>

                            <p>
                                Fill in your details and take the next
                                step in your career.
                            </p>
                        </div>

                        <form
                            className="careers-application-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="careers-form-group">
                                <label>Position Applying For</label>

                                <select
                                    value={selectedJob}
                                    onChange={(e) => setSelectedJob(e.target.value)}
                                    required
                                >
                                    <option value="">Select a position</option>

                                    {jobs.map((job) => (
                                        <option key={job.id} value={job.title}>
                                            {job.title} - {job.location}
                                        </option>
                                    ))}

                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="careers-form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="careers-form-row">

                                <div className="careers-form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                <div className="careers-form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        placeholder="Enter phone number"
                                        pattern="[0-9]{10}"
                                        maxLength="10"
                                        required
                                    />
                                </div>

                            </div>

                            <div className="careers-form-group">
                                <label>Upload Resume (PDF/DOC)</label>

                                <label className="careers-file-upload">
                                    <FaUpload />
                                    <span>Choose your resume</span>

                                    <input
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        required
                                    />
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="careers-submit-btn"
                            >
                                Submit Application <FaArrowRight />
                            </button>

                        </form>

                    </div>
                </div>
            )}

        </main>
    );
}
