
import {
    Sun,
    Store,
    Banknote,
    Landmark,
    GraduationCap
} from 'lucide-react';

import '../../css/industries.css';

function Industries() {

    const industries = [
        { name: 'AgriTech', icon: Sun },
        { name: 'Retail', icon: Store },
        { name: 'FinTech', icon: Banknote },
        { name: 'BFSI', icon: Landmark },
        { name: 'Education', icon: GraduationCap }
    ];

    return (
        <section className="industries-section home-industries-section">

            <div className="industries-heading">
                <h2>Industries We Serve</h2>

                <p>
                    Empowering diverse businesses with smart, scalable
                    on-ground and digital solutions across FinTech,
                    BFSI, education, agritech, and retail.
                </p>
            </div>

            <div className="industries-slider">
                <div className="industries-track">

                    {[1, 2, 3, 4].map((group) => (
                        <div className="industries-group" key={group} aria-hidden={group !== 1}>

                            {industries.map((industry) => {
                                const Icon = industry.icon;

                                return (
                                    <div className="industry-item" key={industry.name}>

                                        <div className="industry-icon">
                                            <Icon size={35} strokeWidth={1.8} />
                                        </div>

                                        <h3>{industry.name}</h3>

                                    </div>
                                );
                            })}

                        </div>
                    ))}

                </div>
            </div>

            <div className="industries-footer">
                + Other Service-Based Industries
            </div>

        </section>
    );
}

export default Industries;
