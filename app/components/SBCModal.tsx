import { useState } from "react";
import Link from 'next/link'

import { SBCAproducts } from '@/app/data/sbcaData';
import { SBCPproducts } from '@/app/data/sbcpData';

const SBCModal = ({ addonProduct, isModalOpen, toggleModal, product }  ) => {

    let additionalFeatures = [];
    let addonTitle = '';
    let addonDescription = '';

    if(addonProduct === 'sbcp') {
        additionalFeatures = SBCPproducts;
        addonTitle = 'Payroll';
        addonDescription = 'Get started with everything you need to run your payroll stress-free, and link directly to your Saiste Accounting software. No commitment, cancel at any time.';
    } else if (addonProduct === 'sbca') {
        additionalFeatures = SBCAproducts;
        addonTitle = 'Accounting';
        addonDescription = 'Get started with everything you need to make your accounting stress-free, and link directly to your Saiste Payroll software. No commitment, cancel at any time.';
    }

    const [selectedFeature, setSelectedFeature] = useState(additionalFeatures[0] ?? null);

    const handleSelectChange = (event) => {
        const found = additionalFeatures.find(feature => feature.title === event.target.value);
        setSelectedFeature(found);
    };

  return (
    <div className={`next-modal ${isModalOpen ? "open" : ""}`}>
        <div className="next-modal-overlay" onClick={toggleModal}></div>
        <div className="next-modal-content">
            <div className="next-modal-header" onClick={toggleModal}>
                <button className="next-modal-toggle">X</button>
            </div>
            <div className="next-modal-body">
                <div className="next-modal-addon">
                    <div className="next-modal-addon-details">
                        <h3>Want to add {addonTitle}?</h3>
                        <p>{addonDescription}</p>
                    </div>
                    <div className="next-modal-addon-selection">
                        <label htmlFor="next-modal-addon-select"><strong>{addonTitle} plan:</strong></label>
                        <select id="next-modal-addon-select" name="addon-select" onChange={handleSelectChange}>
                            {additionalFeatures.map((feature, index) => (
                                <option key={index} value={feature.title}>{feature.title} {new Intl.NumberFormat("en-IE", { style: "currency", currency: selectedFeature ? selectedFeature.currency : "EUR", 
                  maximumFractionDigits: 0,
                  minimumFractionDigits: 0  }).format(feature.price)}/month</option>
                            ))}
                        </select>
                    </div>
                    <div className="next-card-price">
                        <p className="next-card-price-period">
                        <span className="next-card-price-amount">
                            {new Intl.NumberFormat("en-IE", { style: "currency", currency: selectedFeature ? selectedFeature.currency : "EUR" }).format((product.price + (selectedFeature ? selectedFeature.price : 0))*0.1)}
                        </span> per month / excl VAT*</p>
                    </div>
                    <div className="next-modal-addon-savings">
                        <p>{selectedFeature.savingsText}, then {new Intl.NumberFormat("en-IE", { style: "currency", currency: selectedFeature ? selectedFeature.currency : "EUR", 
                  maximumFractionDigits: 0,
                  minimumFractionDigits: 0  }).format(product.price + (selectedFeature ? selectedFeature.price : 0))} a month.</p>
                        <p><strong>You save {new Intl.NumberFormat("en-IE", { style: "currency", currency: selectedFeature ? selectedFeature.currency : "EUR" }).format((product.price + (selectedFeature ? selectedFeature.price : 0))*0.9)}</strong></p>
                    </div>
                    <div className="next-modal-actions-area">
                        <Link href={`/cart/?product=${product.title.toLowerCase().replace(/\s+/g, '_')}&addon=${selectedFeature.title.toLowerCase().replace(/\s+/g, '_')}`} className="next-modal-cta next-card-button next-cta-primary">Get {addonTitle}</Link>
                        <Link href={`/cart/?product=${product.title.toLowerCase().replace(/\s+/g, '_')}`} className="next-modal-cta next-card-button next-cta-secondary" onClick={toggleModal}>No Thanks</Link>
                    </div>
                </div>   

              <div className="next-modal-features">
                <h4>{addonTitle} Features:</h4>
                <ul>
                  {selectedFeature?.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
        </div>
    </div>
  )
}

export default SBCModal;