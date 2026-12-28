
import React, { useEffect, useState } from 'react';
import '../../css/preloader.css';

function Preloader() {
    const [visible, setVisible] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const handleLoad = () => {
            setFadeOut(true);

            setTimeout(() => {
                setVisible(false);
            }, 500);
        };

        if (document.readyState === 'complete') {
            handleLoad();
        } else {
            window.addEventListener('load', handleLoad);
        }

        return () => {
            window.removeEventListener('load', handleLoad);
        };
    }, []);

    if (!visible) return null;

    return (
        <div className={`site-preloader ${fadeOut ? 'fade-out' : ''}`}>
            <div className="preloader-content">
                <img
                    src="/images/bg/logos.png"
                    alt="Bisani Brothers"
                    className="preloader-logo"
                />

                <div className="preloader-line">
                    <span></span>
                </div>
            </div>
        </div>
    );
}

export default Preloader;
