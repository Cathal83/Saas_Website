"use client";

import { useState } from "react";

import ProductFeaturesTabContent from "./ProductFeaturesTabContent";

const ProductFeaturesTabset = ({ features }) => {

    const [activeTab, setActiveTab] = useState(0);

    const handleTabClick = (index) => {
        setActiveTab(index);
    };

    return (
        <div className="next-tabset">
            <div className="next-tabset-tabs">
                {features.map((feature, index) => (
                    <button
                        key={index}
                        className={`next-tabset-tab ${index === activeTab ? "active" : ""}`}
                        onClick={() => handleTabClick(index)}
                    >
                        {feature.title}
                    </button>
                ))}
            </div>
            <div className="next-tabset-contents">
                {features.map((feature, index) => (
                    <ProductFeaturesTabContent key={index} feature={feature} isActive={index === activeTab} />
                ))}
            </div>
        </div>
    )
}
      

export default ProductFeaturesTabset;