import { ArrowUpRight, Banknote, Megaphone, Search, UsersRound, Zap } from 'lucide-react';

const whyChooseUs = [
    { title: 'Pan-Industry Execution Experience', text: 'Deep execution experience across FinTech, FMCG, retail, and other sectors.' },
    { title: 'Rapid Team Deployment & Scalability', text: 'Teams can be deployed and scaled to match project needs and timelines.' },
    { title: 'Process-Driven Governance', text: 'Defined processes, regular reporting, and transparent performance tracking.' },
    { title: 'On-Ground Accountability', text: 'Clear ownership of field execution, quality, and project outcomes.' }
];

export const services = [
    {
        slug: 'sales-growth', navTitle: 'Sales & Growth Solutions', icon: ArrowUpRight, heroImage: 'https://www.bisanibrothers.com/assets/bg/sales_and_growth_bg.webp', eyebrow: 'SALES AND SERVICE SUPPORT',
        title: 'Sales and Service Support', headline: 'Driving Sales, Expanding Markets.',
        description: 'We accelerate business growth through structured merchant onboarding, focused lead generation, and efficient sales execution across key markets and industries.',
        introTitle: 'Turning Opportunities into Results',
        overview: 'Our Sales & Growth Solutions are designed to help businesses turn opportunities into measurable results. By combining trained field teams, structured processes, and real-time reporting, we drive growth across FinTech, BFSI, lending, and allied sectors, ensuring performance that scales with your ambitions.',
        challengesIntro: 'We address common barriers that keep businesses from growing consistently across markets.',
        challenges: [
            ['Acquisition Difficulty', 'Difficulty acquiring and onboarding merchants efficiently across regions.'],
            ['Low Visibility', 'Limited visibility into customer engagement and market insights can lead to missed opportunities.'],
            ['Inefficient Processes', 'Unstructured sales and follow-up processes can reduce conversion rates.'],
            ['Expansion Hurdles', 'Expanding into new territories while maintaining consistent performance standards.']
        ],
        deliverablesIntro: 'End-to-end support to help convert every opportunity into tangible growth.',
        deliverables: ['Merchant onboarding and activation', 'Lead generation and structured sales funnels', 'Sales conversion and follow-up management', 'Market surveys and actionable customer insights', 'Territory expansion and performance tracking'],
        detailSections: [
            { title: 'B2B and B2C Services', paragraphs: ['We execute structured sales and service support for B2B and B2C channels across India. For B2B engagements, we onboard merchants, distributors, and channel partners with disciplined field processes and account follow-up.', 'For B2C programs, trained teams and call support drive customer acquisition, activation, and retention with measurable conversion tracking.'] }
        ],
        whyChooseUs,
        closingTitle: "Let's Build Your Sales Engine",
        closingText: 'Tell us about your sales goals and our team will get in touch to discuss the right field execution plan.'
    },
    {
        slug: 'survey-market-research', navTitle: 'Survey & Market Research', icon: Search, heroImage: 'https://www.bisanibrothers.com/assets/bg/Survery_Marketing_Research.webp', eyebrow: 'SURVEY AND MARKET RESEARCH',
        title: 'Survey & Market Research', headline: 'Understanding Markets. Informing Decisions.',
        description: 'We gather real-time market insights through structured surveys and on-ground research to help businesses make informed, data-backed decisions.',
        introTitle: 'Real-World Inputs. Strategic Insights.',
        overview: 'Our Survey & Market Research solutions deliver accurate, on-ground data that helps businesses make confident decisions.',
        challengesIntro: 'We help close the gap between assumptions and what is happening in the market.',
        challenges: [
            ['Limited Visibility', 'Limited understanding of customer preferences and competitor activity in target markets.'],
            ['Data Gaps', 'Differences between desk research and on-ground realities can affect strategy.'],
            ['Validation Issues', 'Difficulty validating assumptions before major investments or rollouts.'],
            ['Inconsistent Data', 'Inconsistent collection methods can affect decision quality and speed.']
        ],
        deliverablesIntro: 'Trained field teams gather accurate, structured data so you can see the full picture of your market.',
        deliverables: ['Consumer and merchant surveys', 'Market and territory assessments', 'Product feedback and sampling studies', 'Data collection with structured reporting'],
        detailSections: [
            { title: 'On-Ground Field Research Execution', paragraphs: ['We deploy trained feet-on-street teams to collect structured consumer and merchant data across cities and territories. Field associates follow defined questionnaires, geo-tagging, and quality checks so insights reflect real on-ground conditions.', 'Whether you need pilot-market validation or nationwide sampling, our offline and online service coordination keeps data collection consistent, auditable, and aligned to your research objectives.'] }
        ],
        whyChooseUs,
        closingTitle: 'Turn Data into Decisions',
        closingText: 'Tell us what you need to learn about your market and we will plan the field research with you.'
    },
    {
        slug: 'staffing-solutions', navTitle: 'Staffing Solutions', icon: UsersRound, heroImage: 'https://www.bisanibrothers.com/assets/bg/Staffing_Solutions.webp', eyebrow: 'STAFFING SERVICES',
        title: 'Staffing Services & Feet on Street Workforce', headline: 'Deployed with Purpose.',
        description: 'We provide trained, deployment-ready manpower to support sales, operations, and business expansion across multiple industries and project requirements.',
        introTitle: 'Talent Aligned with Efficiency',
        overview: 'Our Staffing Solutions provide trained, deployment-ready teams for field sales, operations, and expansion projects.',
        challengesIntro: 'We help teams maintain coverage and quality while staffing needs change.',
        challenges: [
            ['Sourcing Difficulty', 'Difficulty sourcing qualified field talent at scale across multiple cities.'],
            ['High Attrition', 'Attrition can affect continuity and performance on critical projects.'],
            ['Scaling Speed', 'Slow mobilization when project timelines require rapid deployment.'],
            ['Quality Control', 'Maintaining consistent training and quality standards across distributed teams.']
        ],
        deliverablesIntro: 'Comprehensive staffing support helps your operations stay ready as project demands change.',
        deliverables: ['Trained manpower deployment across industries', 'Sales, operations, and support staff', 'Flexible short- and long-term staffing models', 'Centralized coordination and performance monitoring'],
        detailSections: [
            { title: 'Feet on Street (FOS) Services', paragraphs: ['Our field force teams handle merchant visits, document collection, and last-mile follow-ups. Teams work with defined territories, daily check-ins, and structured MIS reporting so you can track activity and outcomes.', 'We mobilize trained professionals for single-city coverage or multi-region programs.'] },
            { title: 'Gig & On-Demand Workforce', paragraphs: ['For seasonal peaks, campaigns, or project-based expansion, our flexible workforce model supports short-term assignments with clear KPIs, attendance tracking, and supervisor oversight.', 'Team size can adjust as the project changes.'] },
            { title: 'Third Party Payroll Services', paragraphs: ['We coordinate compensation, documentation, and payroll processes for outsourced field and operations staff, helping keep teams deployment-ready and administrative work organized.'] }
        ],
        whyChooseUs,
        faqs: [
            ['What staffing services do you provide?', 'Trained manpower deployment for field sales, operations, and support roles, including bulk hiring, rapid mobilization, centralized coordination, and performance monitoring.'],
            ['Do you provide feet on street field force services?', 'Yes. Teams support merchant visits, onboarding, collections, and last-mile execution with territory mapping and structured reporting.'],
            ['Can you supply a gig workforce for short-term projects?', 'Yes. Flexible on-demand teams can support seasonal campaigns, product launches, and short-term expansion.'],
            ['Do you handle third party payroll services?', 'We support payroll coordination and compliance documentation for outsourced field and operational staff.']
        ],
        closingTitle: 'Build Your Team with BBPL',
        closingText: 'Share your staffing needs and our team will get in touch to plan deployment.'
    },
    {
        slug: 'btl-atl', navTitle: 'BTL & ATL Activation', icon: Megaphone, heroImage: 'https://www.bisanibrothers.com/assets/bg/BTL_ATL_Activities.webp', eyebrow: 'BTL ATL FIELD FORCE SERVICES',
        title: 'BTL ATL Field Force Services', headline: 'Creating Visibility, Driving Engagement.',
        description: 'We execute on-ground and promotional campaigns that build brand visibility, create audience engagement, and support last-mile sales impact.',
        introTitle: 'Connecting Brands with Audiences',
        overview: 'Our BTL & ATL Activation services create memorable brand experiences and measurable on-ground impact.',
        challengesIntro: 'We bring structure and measurement to brand activity across locations.',
        challenges: [
            ['Low Visibility', 'Brands can struggle to stand out in crowded local markets.'],
            ['Inconsistent Execution', 'Campaign quality can vary across locations without standard processes.'],
            ['Engagement Issues', 'Promotional spend may not translate into meaningful audience engagement.'],
            ['Unmeasured Impact', 'It can be difficult to measure campaign reach and on-ground effectiveness.']
        ],
        deliverablesIntro: 'From launch through last-mile impact, we manage the field execution of your brand activity.',
        deliverables: ['Product launches and brand activations', 'Sampling and promotional campaigns', 'Retail and feet-on-street activities', 'Campaign execution with structured reporting'],
        detailSections: [
            { title: 'Brand Promotion Activity', paragraphs: ['We plan and execute brand promotion at retail counters, high-footfall locations, events, and community touchpoints. Field teams manage sampling, demonstrations, lead capture, and audience engagement while following brand guidelines and campaign checklists.', 'Structured reporting helps you evaluate reach, interaction quality, and sales impact.'] }
        ],
        whyChooseUs,
        closingTitle: 'Plan Your Next Activation',
        closingText: 'Tell us about your campaign and we will help plan on-ground execution.'
    },
    {
        slug: 'lending-collection', navTitle: 'Lending & Collection', icon: Banknote, heroImage: 'https://www.bisanibrothers.com/assets/bg/Lending_Collection.webp', eyebrow: 'FINANCIAL SERVICES PROVIDER',
        title: 'Financial Services Provider', headline: 'Supporting Financial Journeys Responsibly.',
        description: 'We support lending operations with trained teams and process-driven customer engagement, helping improve follow-ups, repayments, and overall collection efficiency.',
        introTitle: 'Transparency, Compliance, Efficiency',
        overview: 'Our Lending & Collections Solutions support NBFCs and FinTech companies with disciplined field teams and compliant customer engagement.',
        challengesIntro: 'We help financial institutions expand operations while maintaining consistent customer engagement and oversight.',
        challenges: [
            ['Efficient Scaling', 'Scaling sales and collection teams while maintaining quality standards.'],
            ['Compliance & Ethics', 'Supporting compliant, ethical customer interactions across territories.'],
            ['Communication Quality', 'Inconsistent borrower communication can affect collection outcomes.'],
            ['Performance Monitoring', 'Limited visibility into field team activity and outcomes.']
        ],
        deliverablesIntro: 'Trained support and ethical execution help bridge financial institutions and their customers.',
        deliverables: ['Lending product sales support', 'Dedicated call center operations', 'Field and tele-collections assistance', 'Structured reporting and compliance-led execution'],
        detailSections: [
            { title: 'Financial Services Provider Support', paragraphs: ['We act as an execution partner for NBFCs, FinTech lenders, and financial institutions; we are not a lender. Trained field and call-center professionals support lending product sales, borrower communication, and compliant collections.', 'Structured reporting, ethical engagement protocols, and territory-wise performance tracking help financial partners scale outreach while maintaining trust and regulatory alignment.'] }
        ],
        whyChooseUs,
        closingTitle: 'Discuss Your Lending Support Needs',
        closingText: 'Share your operational requirements and our team will get in touch.'
    },
    {
        slug: 'ev-infrastructure', navTitle: 'EV Infrastructure', icon: Zap, heroImage: 'https://www.bisanibrothers.com/assets/bg/ev.webp', eyebrow: 'EV SUPPORT SERVICES',
        title: 'EV Support Services', headline: 'Powering Expansion, On-Ground Execution.',
        description: 'We support EV infrastructure companies with location identification, partner onboarding, field verification, and rollout coordination to enable faster and efficient expansion of charging networks across markets.',
        introTitle: 'Accelerate Your Charging Network Deployment',
        overview: 'Our EV Infrastructure Rollout Support helps companies identify locations, onboard partners, and coordinate multi-city expansion.',
        challengesIntro: 'Our field coordination helps resolve the practical challenges that can slow charging network rollouts.',
        challenges: [
            ['Location Feasibility', 'Identifying viable charging locations and completing proper due diligence.'],
            ['Partner Alignment', 'Onboarding and coordinating local partners for smooth rollouts.'],
            ['Execution Gaps', 'Bridging the gap between planning and on-ground installation timelines.'],
            ['Multi-City Complexity', 'Coordinating expansion across multiple markets at the same time.']
        ],
        deliverablesIntro: 'End-to-end field support helps coordinate an efficient EV infrastructure rollout.',
        deliverables: ['Location identification and feasibility assessment', 'Property owner outreach and partner onboarding', 'Field verification and site readiness checks', 'Coordination during charger installation', 'Real-time tracking and reporting across locations'],
        detailSections: [
            { title: 'Verification Services', paragraphs: ['Our verification services check site readiness, partner credentials, and on-ground conditions before installation proceeds. Field teams confirm accessibility, power availability, documentation, and required checkpoints.', 'Structured verification reports help teams assess whether sites are ready before rollout investment is committed.'] }
        ],
        whyChooseUs,
        closingTitle: 'Scale Your EV Network',
        closingText: 'Tell us about your rollout plan and we will discuss the field support you need.'
    }
];
