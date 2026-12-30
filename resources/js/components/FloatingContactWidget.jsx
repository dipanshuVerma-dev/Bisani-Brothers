
import React, { useState } from 'react';
import {
    FaWhatsapp,
    FaEnvelope,
    FaPhoneAlt,
    FaTimes,
    FaCommentDots
} from 'react-icons/fa';

import '../../css/floating-contact.css';

const FloatingContactWidget = () => {

    // Initially widget closed rahega
    const [isOpen, setIsOpen] = useState(false);

    const whatsappNumber = '919793649177';
    const phoneNumber = '+915224530208';
    const emailAddress = 'contact@bisanibrother.com';

    return (
        <div className={`floating-contact ${isOpen ? 'active' : ''}`}>

            {/* Contact Options */}
            <div className="floating-contact-items">

                {/* WhatsApp */}
                <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="floating-contact-btn whatsapp-btn"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                >
                    <FaWhatsapp />
                    <span className="contact-tooltip">WhatsApp</span>
                </a>

                {/* Email */}
                <a
                    href={`mailto:${emailAddress}`}
                    className="floating-contact-btn email-btn"
                    aria-label="Email"
                    title="Email"
                >
                    <FaEnvelope />
                    <span className="contact-tooltip">Email Us</span>
                </a>

                {/* Call */}
                <a
                    href={`tel:${phoneNumber}`}
                    className="floating-contact-btn phone-btn"
                    aria-label="Call Us"
                    title="Call Us"
                >
                    <FaPhoneAlt />
                    <span className="contact-tooltip">Call Us</span>
                </a>

            </div>

            {/* Main Toggle Button */}
            <button
                type="button"
                className="floating-contact-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close contact options' : 'Open contact options'}
                aria-expanded={isOpen}
            >
                <span className="toggle-icon open-icon">
                    <FaCommentDots />
                </span>

                <span className="toggle-icon close-icon">
                    <FaTimes />
                </span>
            </button>

        </div>
    );
};

export default FloatingContactWidget;
