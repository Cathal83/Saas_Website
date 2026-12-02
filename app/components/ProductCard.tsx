"use client";

import { useState } from "react";

import SBCModal from '@/app/components/SBCModal';

const ProductCard = ({product }) => {
  const ios = "https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/neutral%20slate/logo-osx.svg?iar=0&hash=95A0BE1E58D2834019B2BAF5A3382462";
  const android = "https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/neutral%20slate/logo-android.svg?iar=0&hash=375FFEEABBCF199EE9D94721A1D53883";

  const { title, subtitle, users, ctaStyle, price, currency, savingsText, savingsAmount, features, compatability, showModal, addonProduct, recommended=null } = product
  
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
        <div className={`next-product-card ${recommended ? "next-card-recommended" : ""}`}>
          {recommended ? <span className="next-card-recommended-tag">Recommended</span> : null}
          <div className="next-card-content">
              <div className="next-card-title">
                <h3>{title}</h3>
                <p className="next-card-subtitle">
                  {subtitle}
                </p>
                <p className="next-card-user">
                  {users && users}
                </p>
              </div>
              <div className="next-card-price">
                <p className="next-card-price-amount">
                  {new Intl.NumberFormat("en-IE", { style: "currency", currency: currency }).format(price)}
                </p>
                <p className="next-card-price-period">per month / excl VAT*</p>
              </div>
              <div className="next-card-savings">
                <p>{savingsText} then {new Intl.NumberFormat("en-IE", { 
                  style: "currency", 
                  currency: currency,   
                  maximumFractionDigits: 0,
                  minimumFractionDigits: 0 
                }).format(price)} a month</p>
                <p><strong>You save {new Intl.NumberFormat("en-IE", { style: "currency", currency: currency }).format(savingsAmount)}</strong></p>
              </div>
              <div className="next-card-cta">
                <button className={`next-card-button next-cta-${ctaStyle}`} {...(showModal && { onClick: toggleModal })}>Get {savingsText}</button>
              </div>
              <div className="next-card-features">
                <h4>Features</h4>
                <ul>
                  {features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="next-card-compatability">
              <p>Compatible with:</p>
              {compatability.map((os, index) => (
                <span key={index}>{os.toLowerCase() === "ios" ? <img src={ios} alt="iOS" /> : os.toLowerCase() === "android" ? <img src={android} alt="Android" /> : os}</span>
              ))}
            </div>
        </div>
        {showModal && <SBCModal addonProduct={addonProduct} isModalOpen={isModalOpen} toggleModal={toggleModal} product={product} />}
      </>
  )
}

export default ProductCard;
