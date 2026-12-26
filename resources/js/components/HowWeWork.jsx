
import {
    Users,
    Rocket,
    Megaphone,
    ChartNoAxesCombined,
    ArrowRight
} from 'lucide-react';

import '../../css/how-we-work.css';

function HowWeWork() {

    const steps = [
        {
            title: 'ALIGN',
            description: 'Align with business goals',
            icon: Users
        },
        {
            title: 'DEPLOY',
            description: 'Deploy teams & strategies',
            icon: Rocket
        },
        {
            title: 'EXECUTE',
            description: 'Execute on ground',
            icon: Megaphone,
            active: true
        },
        {
            title: 'OPTIMIZE',
            description: 'Deliver measurable growth',
            icon: ChartNoAxesCombined
        }
    ];

    return (
        <section className="how-we-work-section">

            <div className="how-we-work-container">

                <div className="how-we-work-heading">

                    <h2>How We Work With You</h2>

                    <p>
                        We align with your business goals, deploy the right
                        teams and strategies, execute on ground, and
                        continuously optimise performance to deliver
                        measurable growth.
                    </p>

                </div>

                <div className="work-steps">

                    {steps.map((step, index) => {

                        const StepIcon = step.icon;

                        return (
                            <div
                                className={`work-step ${step.active ? 'active' : ''}`}
                                key={index}
                            >

                                <div className="work-step-icon">
                                    <StepIcon size={34} strokeWidth={1.4} />
                                </div>

                                <h3>{step.title}</h3>

                                <p>{step.description}</p>

                            </div>
                        );
                    })}

                </div>

                <div className="work-button-wrapper">

                    <a href="/why-work-with-us" className="work-button">
                        Work With Us
                        <ArrowRight size={21} />
                    </a>

                </div>

            </div>

        </section>
    );
}

export default HowWeWork;
