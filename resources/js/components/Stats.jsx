
import { useEffect, useRef, useState } from 'react';
import '../../css/stats.css';

function Stats() {
    const statsRef = useRef(null);
    const [startAnimation, setStartAnimation] = useState(false);

    const statistics = [
        {
            number: 10,
            suffix: '+',
            label: 'YEARS EXPERIENCE'
        },
        {
            number: 150,
            suffix: '+',
            label: 'HAPPY CLIENTS'
        },
        {
            number: 400000,
            suffix: '+',
            label: 'MERCHANT OUTLETS'
        },
        {
            number: 2100,
            suffix: '+',
            label: 'FIELD & CALL CENTER TEAM'
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStartAnimation(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );

        if (statsRef.current) {
            observer.observe(statsRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className="stats-section" ref={statsRef}>
            <div className="stats-container">

                {statistics.map((item, index) => (
                    <StatItem
                        key={index}
                        item={item}
                        animate={startAnimation}
                    />
                ))}

            </div>s
        </section>
    );
}

function StatItem({ item, animate }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!animate) return;

        const duration = 2000;
        const startTime = performance.now();

        let animationFrame;

        const updateCount = (currentTime) => {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            setCount(Math.floor(easedProgress * item.number));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(updateCount);
            } else {
                setCount(item.number);
            }
        };

        animationFrame = requestAnimationFrame(updateCount);

        return () => cancelAnimationFrame(animationFrame);
    }, [animate, item.number]);

    return (
        <div className="stat-item">
            <h2>
                {count.toLocaleString('en-IN')}
                {item.suffix}
            </h2>

            <p>{item.label}</p>
        </div>
    );
}

export default Stats;
