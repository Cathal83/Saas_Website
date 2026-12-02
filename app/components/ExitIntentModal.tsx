"use client";

import { useState, useEffect, useRef } from "react";

const ExitIntentModal = ({ data }) => {

    const [isModalShown, setIsModalShown] = useState(false);
    const hasFired = useRef(false);

    const toggleExitIntentModal = () => {
        setIsModalShown((prev) => !prev);
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (hasFired.current) return;
            var scroll = window.pageYOffset || document.documentElement.scrollTop;
            if ((e.pageY - scroll) < 7 || (window.innerHeight - e.clientY) <= 7) {
                hasFired.current = true;
                setIsModalShown(true);
                document.removeEventListener("mousemove", handleMouseMove);
            }
        };

        document.addEventListener("mousemove", handleMouseMove);
        return () => document.removeEventListener("mousemove", handleMouseMove);
    }, []);

  return (
    <div className={`next-modal ${isModalShown ? "open" : ""} exit-intent-modal`}>
        <div className="next-modal-overlay" onClick={toggleExitIntentModal}></div>
        <div className="next-modal-content">
            <div className="next-modal-header" onClick={toggleExitIntentModal}>
                <button className="next-modal-toggle">X</button>
            </div>
            <div className="next-modal-body">
                <div className="next-modal-description">
                    <h2>{data.title}</h2>
                    {data.subtitle.map((line, index) => (
                        <p key={index} dangerouslySetInnerHTML={{ __html: line }}></p>
                    ))}
                    <div className="next-modal-actions-area">
                        <button className="next-modal-cta next-card-button next-cta-primary">{data.primaryCTA}</button>
                        <button className="next-modal-cta next-card-button next-cta-secondary" onClick={toggleExitIntentModal}>{data.secondaryCTA}</button>
                    </div>
                </div>   
                <div className="next-modal-media">
                    <img src={data.image} alt="" />
                </div>   
            </div>
        </div>
    </div>
  )
}

export default ExitIntentModal;
