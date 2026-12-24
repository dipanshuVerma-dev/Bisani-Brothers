
import '../../css/stats.css';

function Stats() {

    const statistics = [
        {
            number: '10+',
            label: 'YEARS EXPERIENCE'
        },
        {
            number: '150+',
            label: 'HAPPY CLIENTS'
        },
        {
            number: '400000+',
            label: 'MERCHANT OUTLETS'
        },
        {
            number: '2100+',
            label: 'FIELD & CALL CENTER TEAM'
        }
    ];

    return (
        <section className="stats-section">

            <div className="stats-container">

                {statistics.map((item, index) => (
                    <div className="stat-item" key={index}>

                        <h2>{item.number}</h2>

                        <p>{item.label}</p>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Stats;
