
import { Star } from 'lucide-react';
import '../../css/testimonials.css';

function Testimonials() {

    const testimonials = [
        {
            review: '“Bisani Brothers helped us scale merchant onboarding across Tier 2 cities with disciplined field execution and daily reporting.”',
            name: 'FinTech Client',
            designation: 'Operations Head · FinTech'
        },
        {
            review: '“Their staffing model gave us reliable field sales teams within weeks. Culture fit and retention were noticeably better.”',
            name: 'NBFC Partner',
            designation: 'HR Manager · Staffing'
        },
        {
            review: '“BTL activations were structured, measurable, and delivered strong on-ground visibility for our product launch.”',
            name: 'Consumer Brand',
            designation: 'Marketing Lead · BTL Activation'
        }
    ];

    return (
        <section className="testimonials-section">

            <div className="testimonials-container">

                <div className="testimonials-heading">
                    <span>CLIENT VOICES</span>
                    <h2>Trusted by Growing Businesses</h2>
                </div>

                <div className="testimonials-grid">

                    {testimonials.map((item, index) => (

                        <div className="testimonial-card" key={index}>

                            <div className="testimonial-stars">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={19}
                                        fill="currentColor"
                                        strokeWidth={1.5}
                                    />
                                ))}
                            </div>

                            <p className="testimonial-review">
                                {item.review}
                            </p>

                            <div className="testimonial-divider"></div>

                            <div className="testimonial-client">
                                <h3>{item.name}</h3>
                                <span>{item.designation}</span>
                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Testimonials;
