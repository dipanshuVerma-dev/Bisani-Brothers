
import '../../css/trusted-brands.css';

function TrustedBrands() {

    const brands = [
        {
            name: 'Agrim',
            image: 'https://www.bisanibrothers.com/assets/brands/Agrim.jpeg'
        },
        {
            name: 'Jio Haptik',
            image: 'https://www.bisanibrothers.com/assets/brands/Jio-Haptik.png'
        },
        {
            name: 'Airtel Payments Bank',
            image: 'https://www.bisanibrothers.com/assets/brands/Airtel-Payment.png'
        },
        {
            name: 'Finnable',
            image: 'https://www.bisanibrothers.com/assets/brands/Finnable.jpeg'
        },
        {
            name: 'Flexiloan',
            image: 'https://www.bisanibrothers.com/assets/brands/Flexiloan.jpeg'
        },
        {
            name: 'InCred',
            image: 'https://www.bisanibrothers.com/assets/brands/InCred.jpeg'
        },
        {
            name: 'Kissht',
            image: 'https://www.bisanibrothers.com/assets/brands/Kissht.jpeg'
        },
        {
            name: 'Mosambee',
            image: 'https://www.bisanibrothers.com/assets/brands/Mosambee.jpeg'
        },
        {
            name: 'RocketPay',
            image: 'https://www.bisanibrothers.com/assets/brands/RocketPay.webp'
        },
        {
            name: 'Pine Labs',
            image: 'https://www.bisanibrothers.com/assets/brands/Pine-Labs.jpeg'
        },
        {
            name: 'Jio',
            image: 'https://www.bisanibrothers.com/assets/brands/Jio.png'
        },
        {
            name: 'Basic',
            image: 'https://www.bisanibrothers.com/assets/brands/Basic.jpeg'
        },
        {
            name: 'FatakPay',
            image: 'https://www.bisanibrothers.com/assets/brands/FatakPay.jpeg'
        }
    ];

    return (
        <section className="trusted-brands-section">

            <div className="trusted-brands-container">

                <h2>Trusted by Leading Brands</h2>

                <div className="brands-marquee">

                    <div className="brands-track">

                        {[...brands, ...brands].map((brand, index) => (

                            <div className="brand-item" key={index}>

                                <img
                                    src={brand.image}
                                    alt={brand.name}
                                />

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
}

export default TrustedBrands;
