
import React, { useState } from 'react';
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaArrowRight
} from 'react-icons/fa';

import '../../css/service-enquiry-form.css';

export default function ServiceEnquiryForm({ serviceTitle = '' }) {
    const [formData, setFormData] = useState({
        fullName: '',
        company: '',
        phone: '',
        email: '',
        requirement: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log({
            ...formData,
            service: serviceTitle
        });

        alert('Thank you! Your enquiry has been received.');

        setFormData({
            fullName: '',
            company: '',
            phone: '',
            email: '',
            requirement: ''
        });
    };

    return (
        <section className="service-enquiry-section" id="contact-form">

            <div className="service-enquiry-container">

                <div className="service-enquiry-layout">

                    {/* LEFT INFORMATION SECTION */}

                    <div className="service-enquiry-info">

                        <span className="service-info-eyebrow">
                            GET IN TOUCH
                        </span>

                        <h2>
                            Let's Build
                            <span>Something Great</span>
                            Together.
                        </h2>

                        <p className="service-info-description">
                            Looking for the right business solution?
                            Tell us about your requirements. Our team
                            will connect with you to understand your
                            goals and explore how we can help.
                        </p>

                        {serviceTitle && (
                            <div className="service-info-current">
                                <span>YOU ARE INTERESTED IN</span>
                                <strong>{serviceTitle}</strong>
                            </div>
                        )}

                        <div className="service-info-divider"></div>

                        <div className="service-info-contact">

                            <div className="service-info-item">
                                <div className="service-info-icon">
                                    <FaPhoneAlt />
                                </div>

                                <div>
                                    <span>CALL US</span>
                                    <a href="tel:+915224530208">
                                        +91-522-4530208
                                    </a>
                                </div>
                            </div>

                            <div className="service-info-item">
                                <div className="service-info-icon">
                                    <FaEnvelope />
                                </div>

                                <div>
                                    <span>EMAIL US</span>
                                    <a href="mailto:contact@bisanibrother.com">
                                        contact@bisanibrother.com
                                    </a>
                                </div>
                            </div>

                            <div className="service-info-item">
                                <div className="service-info-icon">
                                    <FaMapMarkerAlt />
                                </div>

                                <div>
                                    <span>OUR LOCATIONS</span>
                                    <p>Lucknow | Mumbai | Gurugram</p>
                                </div>
                            </div>

                            <div className="service-info-item">
                                <div className="service-info-icon">
                                    <FaClock />
                                </div>

                                <div>
                                    <span>BUSINESS HOURS</span>
                                    <p>Monday – Saturday</p>
                                </div>
                            </div>

                        </div>

                        <div className="service-info-bottom">
                            <p>
                                Have a project in mind?
                                <strong> Let's start a conversation.</strong>
                            </p>
                        </div>

                    </div>


                    {/* RIGHT FORM SECTION */}

                    <div className="service-enquiry-form-panel">

                        <div className="service-form-heading">

                            <span>ENQUIRY FORM</span>

                            <h3>Let's Build Your Sales Engine</h3>

                            <p>
                                Fill out the form below, and our team
                                will get in touch shortly.
                            </p>

                        </div>

                        <form
                            className="service-enquiry-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="service-form-group">
                                <label htmlFor="service-full-name">
                                    FULL NAME
                                </label>

                                <input
                                    type="text"
                                    id="service-full-name"
                                    name="fullName"
                                    placeholder="John Doe"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    required
                                />
                            </div>


                            <div className="service-form-row">

                                <div className="service-form-group">
                                    <label htmlFor="service-company">
                                        COMPANY
                                    </label>

                                    <input
                                        type="text"
                                        id="service-company"
                                        name="company"
                                        placeholder="Company Name"
                                        value={formData.company}
                                        onChange={handleChange}
                                        autoComplete="organization"
                                        required
                                    />
                                </div>

                                <div className="service-form-group">
                                    <label htmlFor="service-phone">
                                        PHONE
                                    </label>

                                    <input
                                        type="tel"
                                        id="service-phone"
                                        name="phone"
                                        placeholder="+91..."
                                        value={formData.phone}
                                        onChange={handleChange}
                                        autoComplete="tel"
                                        pattern="[0-9+\-\s()]{7,20}"
                                        required
                                    />
                                </div>

                            </div>


                            <div className="service-form-group">
                                <label htmlFor="service-email">
                                    EMAIL ADDRESS
                                </label>

                                <input
                                    type="email"
                                    id="service-email"
                                    name="email"
                                    placeholder="john@company.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                />
                            </div>


                            <div className="service-form-group">
                                <label htmlFor="service-requirement">
                                    YOUR REQUIREMENT
                                </label>

                                <textarea
                                    id="service-requirement"
                                    name="requirement"
                                    placeholder="Tell us about your goals and requirements..."
                                    rows="4"
                                    value={formData.requirement}
                                    onChange={handleChange}
                                    required
                                />
                            </div>


                            <button
                                type="submit"
                                className="service-enquiry-submit"
                            >
                                Submit Enquiry
                                <FaArrowRight />
                            </button>

                            <p className="service-form-note">
                                Your information will only be used
                                to respond to your enquiry.
                            </p>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
}
