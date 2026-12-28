
import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, CalendarDays } from 'lucide-react';

import TrustSection from './TrustSection';

import '../../css/blog.css';

const blogData = [
    {
        category: 'Growth Strategy',
        date: 'Oct 08, 2026',
        title: 'What Are the Benefits of Third Party Payroll Services?',
        description: 'Third Party Payroll Services by Bisani Brothers simplify payroll, reduce administrative workload, support workforce growth, and streamline payroll operations.',
        image: '/images/blog/third-party-payroll.webp',
        link: '#'
    },
    {
        category: 'Growth Strategy',
        date: 'Sep 07, 2026',
        title: 'Reliable Sales and Service Support for Business Success',
        description: 'Get reliable Sales And Service Support to improve customer experience, strengthen sales operations, streamline processes, and achieve business growth.',
        image: '/images/blog/sales-service.webp',
        link: '#'
    },
    {
        category: 'Growth Strategy',
        date: 'Aug 14, 2026',
        title: 'B2B and B2C Services to Improve Marketing and Sales',
        description: 'Enhance business growth with B2B and B2C Services from Bisani Brothers. Improve marketing, increase sales, generate leads, and expand your customer reach.',
        image: '/images/blog/b2b-b2c.webp',
        link: '#'
    },
    {
        category: 'Staffing',
        date: 'Aug 12, 2026',
        title: 'Staffing Services for Flexible and Scalable Workforce Solutions',
        description: 'Staffing Services provide flexible workforce solutions for businesses, helping them hire skilled talent, manage changing needs, and support sustainable business growth.',
        image: '/images/blog/staffing.webp',
        link: '#'
    },
    {
        category: 'Growth Strategy',
        date: 'Aug 08, 2026',
        title: 'Fast EV Support Services for Electric Vehicle Networks',
        description: 'Fast EV Support Services for reliable electric vehicle networks. Bisani Brothers helps businesses with efficient EV operations, support, and network growth.',
        image: '/images/blog/ev-support.webp',
        link: '#'
    },
    {
        category: 'FinTech',
        date: 'Jul 21, 2026',
        title: 'How to Choose the Right Financial Services Provider',
        description: 'Choose the right Financial Services Provider with confidence. Learn key factors to compare services, expertise, reliability, and support for long-term business growth.',
        image: '/images/blog/financial-services.webp',
        link: '#'
    },
    {
        category: 'Growth Strategy',
        date: 'Jul 11, 2026',
        title: 'What Is the Difference Between Offline and Online Services for Businesses?',
        description: 'Discover the difference between offline and online services for businesses. Learn how the right offline service provider and digital solutions support business growth.',
        image: '/images/blog/offline-online.webp',
        link: '#'
    },
    {
        category: 'FinTech',
        date: 'Jul 01, 2026',
        title: 'End-to-End B2B Services for Business Success',
        description: 'Bisani Brothers offers end-to-end B2B services, B2C services, lead generation, and marketing solutions in Lucknow to help businesses grow faster and smarter.',
        image: '/images/blog/b2b-services.webp',
        link: '#'
    },
    {
        category: 'Growth Strategy',
        date: 'Jun 23, 2026',
        title: 'Best Fintech Companies in Lucknow for Smart Business Solution',
        description: 'Explore Bisani Brothers, one of the best fintech companies in Lucknow offering fintech financial services, business solutions, and growth support across India.',
        image: '/images/blog/fintech-lucknow.webp',
        link: '#'
    },
    {
        category: 'FinTech',
        date: 'Jun 16, 2026',
        title: 'Top 5 Fintech Companies in India',
        description: 'Discover fintech financial services and solutions supporting business growth across India.',
        image: '/images/blog/top-fintech.webp',
        link: '#'
    },
    {
        category: 'Growth Strategy',
        date: 'Jun 11, 2026',
        title: 'Top Fintech Companies in India for Business Growth',
        description: 'Explore fintech financial services, staffing, market research, sales, and business insights.',
        image: '/images/blog/fintech-growth.webp',
        link: '#'
    },
    {
        category: 'FinTech',
        date: 'Jun 02, 2026',
        title: 'Top Finance Company Near Me for Fast Loan Approval',
        description: 'Learn about financial services, loan options, and support for businesses and individuals.',
        image: '/images/blog/finance-company.webp',
        link: '#'
    },
    {
        category: 'FinTech',
        date: 'May 28, 2026',
        title: 'Best Finance Company Near Me for Quick Loan Approval',
        description: 'Find trusted financial services, quick loan support, and expert assistance.',
        image: '/images/blog/finance-support.webp',
        link: '#'
    },
    {
        category: 'FinTech',
        date: 'May 26, 2026',
        title: 'Top Finance Companies in India for Business Growth',
        description: 'Explore funding, expansion, and financial support for long-term business growth.',
        image: '/images/blog/finance-growth.webp',
        link: '#'
    },
    {
        category: 'Growth Strategy',
        date: 'May 09, 2026',
        title: 'Why Partner-Led Merchant Onboarding Drives Faster Market Expansion',
        description: 'Learn how execution partners help businesses scale merchant onboarding across regions.',
        image: '/images/blog/merchant-onboarding.webp',
        link: '#'
    },
    {
        category: 'FinTech',
        date: 'Apr 28, 2026',
        title: 'Why Structured Rollout Planning Is Essential for Multi-City Project Execution',
        description: 'Understand how disciplined field deployment improves multi-city project execution.',
        image: '/images/blog/rollout-planning.webp',
        link: '#'
    },
    {
        category: 'FinTech',
        date: 'Apr 17, 2026',
        title: 'Why Distributor Networks Are the Fastest Way to Scale Merchant Onboarding',
        description: 'Discover how distributor networks help accelerate merchant onboarding and FinTech expansion.',
        image: '/images/blog/distributor-network.webp',
        link: '#'
    },
    {
        category: 'Growth Strategy',
        date: 'Mar 06, 2026',
        title: 'Building India’s Workforce of the Future',
        description: 'Explore how structured field teams and nationwide employment opportunities support business growth.',
        image: '/images/blog/workforce.webp',
        link: '#'
    }
];

const categories = ['All', 'Growth Strategy', 'FinTech', 'Staffing'];

const Blog = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const articlesPerPage = 9;

    const filteredBlogs = useMemo(() => {
        return blogData.filter((blog) => {
            const matchesCategory =
                activeCategory === 'All' || blog.category === activeCategory;

            const searchText =
                `${blog.title} ${blog.description} ${blog.category}`.toLowerCase();

            return matchesCategory && searchText.includes(searchQuery.toLowerCase());
        });
    }, [activeCategory, searchQuery]);

    const totalPages = Math.ceil(filteredBlogs.length / articlesPerPage);

    const currentBlogs = filteredBlogs.slice(
        (currentPage - 1) * articlesPerPage,
        currentPage * articlesPerPage
    );

    const handleCategory = (category) => {
        setActiveCategory(category);
        setCurrentPage(1);
    };

    const handleSearch = (value) => {
        setSearchQuery(value);
        setCurrentPage(1);
    };

    return (
        <>

            <main className="blog-page">

                {/* Hero Section */}
                <section className="blog-hero">
                    <div className="blog-hero-overlay"></div>

                    <div className="blog-hero-content">
                        <span className="blog-eyebrow">OUR KNOWLEDGE HUB</span>

                        <h1>News & Knowledge Hub</h1>

                        <p>Insights to help you grow.</p>

                        <div className="blog-hero-line"></div>
                    </div>
                </section>

                {/* Blog Listing */}
                <section className="blog-listing">
                    <div className="blog-container">

                        <div className="blog-section-heading">
                            <span>OUR LATEST INSIGHTS</span>
                            <h2>Explore Our Articles</h2>
                            <p>
                                Discover insights, industry trends and practical
                                guidance to help your business grow.
                            </p>
                        </div>

                        {/* Search */}
                        <div className="blog-search-wrapper">
                            <Search size={19} />

                            <input
                                type="text"
                                placeholder="Search articles..."
                                value={searchQuery}
                                onChange={(e) => handleSearch(e.target.value)}
                            />
                        </div>

                        {/* Categories */}
                        <div className="blog-categories">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={
                                        activeCategory === category ? 'active' : ''
                                    }
                                    onClick={() => handleCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* Articles */}
                        <div className="blog-grid">
                            {currentBlogs.length > 0 ? (
                                currentBlogs.map((blog, index) => (
                                    <article className="blog-card" key={`${blog.title}-${index}`}>

                                        <a href={blog.link} className="blog-card-image">
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                }}
                                            />

                                            <span className="blog-card-category">
                                                {blog.category}
                                            </span>
                                        </a>

                                        <div className="blog-card-content">

                                            <div className="blog-card-date">
                                                <CalendarDays size={15} />
                                                {blog.date}
                                            </div>

                                            <h3>{blog.title}</h3>

                                            <p>{blog.description}</p>

                                            <a href={blog.link} className="blog-read-more">
                                                Read Full Article
                                                <ArrowRight size={17} />
                                            </a>

                                        </div>
                                    </article>
                                ))
                            ) : (
                                <div className="blog-no-results">
                                    <h3>No articles found</h3>
                                    <p>Try another search term or category.</p>
                                </div>
                            )}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="blog-pagination">

                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((page) => page - 1)}
                                >
                                    Previous
                                </button>

                                {Array.from({ length: totalPages }, (_, index) => (
                                    <button
                                        key={index}
                                        className={
                                            currentPage === index + 1 ? 'active' : ''
                                        }
                                        onClick={() => setCurrentPage(index + 1)}
                                    >
                                        {index + 1}
                                    </button>
                                ))}

                                <button
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage((page) => page + 1)}
                                >
                                    Next
                                </button>

                            </div>
                        )}

                    </div>
                </section>

                <TrustSection />

            </main>

        </>
    );
};

export default Blog;
