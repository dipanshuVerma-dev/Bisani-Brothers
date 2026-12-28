
import React, { useMemo, useState, useEffect } from 'react';
import {
    Search,
    ChevronDown,
    MessageCircle,
    Mail,
    Phone,
    ArrowRight,
    HelpCircle
} from 'lucide-react';


import '../../css/faqs.css';

const categories = [
    'All',
    'Careers',
    'FinTech',
    'General',
    'Partners',
    'Staffing'
];

const faqData = [
    {
        id: 1,
        category: 'General',
        question: 'What services does Bisani Brothers provide?',
        answer: 'We provide sales execution, staffing solutions, market research, BTL/ATL activation, lending and collection support, and EV infrastructure rollout across India.'
    },
    {
        id: 2,
        category: 'General',
        question: 'Which industries do you serve?',
        answer: 'We work with FinTech, BFSI, NBFC, retail, lending, EV, education, and other service-based industries requiring on-ground execution.'
    },
    {
        id: 3,
        category: 'Staffing',
        question: 'Do you provide bulk hiring and field workforce deployment?',
        answer: 'Yes. We deploy trained field teams for sales, collections, merchant onboarding, and operational roles with structured onboarding and performance tracking.'
    },
    {
        id: 4,
        category: 'FinTech',
        question: 'Can you help with merchant onboarding and QR/POS rollout?',
        answer: 'Yes. We manage partner-led merchant onboarding, distributor networks, and multi-city rollout for digital payment and lending products.'
    },
    {
        id: 5,
        category: 'Careers',
        question: 'How can I apply for a job?',
        answer: 'Visit our Careers page to view open roles and apply online with your resume, or email hr@bisanibrother.com mentioning the role.'
    },
    {
        id: 6,
        category: 'Partners',
        question: 'How do I become a growth partner?',
        answer: 'Visit our Partner With Us or Growth Partner pages to register. Our team reviews applications and connects with suitable candidates.'
    },
    {
        id: 7,
        category: 'General',
        question: 'Where are your offices located?',
        answer: 'Our headquarters is in Lucknow (Indira Nagar). We operate with field teams across multiple states including UP, Bihar, Delhi NCR, and Tamil Nadu.'
    },
    {
        id: 8,
        category: 'General',
        question: 'How quickly can you start a project?',
        answer: 'Depending on scope and city coverage, we can mobilize teams within days to a few weeks after requirement alignment and onboarding.'
    }
];

export default function FAQs() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [openFaq, setOpenFaq] = useState(1);

    useEffect(() => {
        document.title = 'Frequently Asked Questions | Bisani Brothers';
        window.scrollTo(0, 0);
    }, []);

    const filteredFaqs = useMemo(() => {
        return faqData.filter((faq) => {
            const matchesCategory =
                activeCategory === 'All' ||
                faq.category === activeCategory;

            const searchText = searchQuery.toLowerCase().trim();

            const matchesSearch =
                faq.question.toLowerCase().includes(searchText) ||
                faq.answer.toLowerCase().includes(searchText);

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    const handleCategory = (category) => {
        setActiveCategory(category);
        setOpenFaq(null);
    };

    return (
        <>

            <main className="faqs-page">

                {/* HERO */}
                <section className="faqs-hero">
                    <div className="faqs-hero-overlay"></div>

                    <div className="faqs-container">
                        <div className="faqs-hero-content">

                            <span className="faqs-eyebrow">
                                HELP & SUPPORT
                            </span>

                            <h1>
                                Frequently Asked
                                <span>Questions</span>
                            </h1>

                            <p>
                                Find answers to common questions about our
                                services, partnerships, careers and business
                                solutions.
                            </p>

                            <div className="faqs-hero-search">
                                <Search size={21} />

                                <input
                                    type="search"
                                    placeholder="Search your questions..."
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setOpenFaq(null);
                                    }}
                                    aria-label="Search frequently asked questions"
                                />
                            </div>

                        </div>
                    </div>
                </section>

                {/* FAQ CONTENT */}
                <section className="faqs-main-section">
                    <div className="faqs-container">

                        <div className="faqs-heading">
                            <span>HOW CAN WE HELP?</span>
                            <h2>Find the Answers You Need</h2>
                            <p>
                                Browse through our frequently asked questions
                                or search for a specific topic.
                            </p>
                        </div>

                        {/* CATEGORY FILTER */}
                        <div className="faqs-categories">
                            {categories.map((category) => (
                                <button
                                    type="button"
                                    key={category}
                                    className={
                                        activeCategory === category
                                            ? 'faqs-category active'
                                            : 'faqs-category'
                                    }
                                    onClick={() => handleCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* QUESTIONS */}
                        <div className="faqs-list">

                            {filteredFaqs.length > 0 ? (
                                filteredFaqs.map((faq, index) => {
                                    const isOpen = openFaq === faq.id;

                                    return (
                                        <article
                                            className={`faqs-item ${isOpen ? 'open' : ''}`}
                                            key={faq.id}
                                        >
                                            <button
                                                type="button"
                                                className="faqs-question"
                                                aria-expanded={isOpen}
                                                onClick={() => {
                                                    setOpenFaq(
                                                        isOpen ? null : faq.id
                                                    );
                                                }}
                                            >
                                                <span className="faqs-question-number">
                                                    {String(index + 1).padStart(2, '0')}
                                                </span>

                                                <span className="faqs-question-text">
                                                    {faq.question}
                                                </span>

                                                <span className="faqs-chevron">
                                                    <ChevronDown size={20} />
                                                </span>
                                            </button>

                                            {isOpen && (
                                                <div className="faqs-answer">
                                                    <p>{faq.answer}</p>
                                                </div>
                                            )}
                                        </article>
                                    );
                                })
                            ) : (
                                <div className="faqs-empty">
                                    <HelpCircle size={38} />
                                    <h3>No questions found</h3>
                                    <p>
                                        Try another search term or select
                                        a different category.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery('');
                                            setActiveCategory('All');
                                        }}
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}

                        </div>

                        <p className="faqs-results-count">
                            Showing {filteredFaqs.length} of {faqData.length} questions
                        </p>

                    </div>
                </section>

                {/* CONTACT CTA */}
                <section className="faqs-contact-section">
                    <div className="faqs-container">

                        <div className="faqs-contact-card">

                            <div className="faqs-contact-content">
                                <span>NEED MORE HELP?</span>

                                <h2>Still Have Questions?</h2>

                                <p>
                                    Our team is happy to help with your
                                    business requirements. Get in touch
                                    and let's discuss how we can support
                                    your business.
                                </p>

                                <a href="/contact" className="faqs-contact-button">
                                    Contact Us
                                    <ArrowRight size={19} />
                                </a>
                            </div>

                            <div className="faqs-contact-options">

                                <a href="https://wa.me/919839000000"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="faqs-contact-option">
                                    <MessageCircle />
                                    <div>
                                        <span>CHAT WITH US</span>
                                        <strong>Chat on WhatsApp</strong>
                                    </div>
                                </a>

                                <a href="mailto:contact@bisanibrother.com"
                                   className="faqs-contact-option">
                                    <Mail />
                                    <div>
                                        <span>SEND AN EMAIL</span>
                                        <strong>contact@bisanibrother.com</strong>
                                    </div>
                                </a>

                                <a href="tel:+915224530208"
                                   className="faqs-contact-option">
                                    <Phone />
                                    <div>
                                        <span>CALL US DIRECTLY</span>
                                        <strong>+91-522-4530208</strong>
                                    </div>
                                </a>

                            </div>

                        </div>

                    </div>
                </section>

            </main>

        </>
    );
}
