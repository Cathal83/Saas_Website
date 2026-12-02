import React from 'react'

import RowHeader from '@/app/components/RowHeader';
import CustomerLogos from '@/app/components/CustomerLogos'
import ProductHeroBanner from '@/app/components/ProductHeroBanner';
import ProductCard from '@/app/components/ProductCard';
import ProductFeaturesTabset from '@/app/components/ProductFeaturesTabset';
import FAQ from '@/app/components/FAQ';
import BenefitTile from '@/app/components/BenefitTile';

import ExitIntentModal from '@/app/components/ExitIntentModal';

import { SBCAproducts as products, SBCATerms as terms, SBCAfaqs as faqs, SBCAFeatures as features, SBCAExitIntentModalData as exitIntentModalData, sbcaCustomerLogos, SBCABenefits as benefits } from '@/app/data/sbcaData';

export const metadata = {
    title: "SBCA Page",
    description: "This is the SBCA page",
};

const HeroBannerData = {
    title: "Easy accounting software for small businesses",
    subtitle: "Perfect for sole traders and small business owners, Saiste Accounting has your books covered. Get 90% off for 6 months, then from €17/month (ex. VAT).",
    heroUI: "https://www.sage.com/en-gb/-/media/new-brand/illustrations/character%20illustrations/benefits%20and%20features/character-illustration_benefits-features_vat_accounting_onboarding/light%20background/character-illustration-vat-accounting-over-light-708w708h.svg?iar=0&hash=B1BB31A4159B00C6AB449C2D1B301B2D"
}

const SbcaPage = () => {
  return (
    <div>
      <ProductHeroBanner 
        title={HeroBannerData.title} 
        subtitle={HeroBannerData.subtitle} 
        heroUI={HeroBannerData.heroUI} 
      />
      <CustomerLogos logos={sbcaCustomerLogos} theme="light" />
      <div className="container">
        <RowHeader title="Plans to support you and your business" subtitle="Get full access to your product, and upgrade or cancel at any time. No long-term contracts, commitments or hidden fees." />
        <div className="product-card-row" id="pricing">
          {products.length > 0 && products.map((product, index) => (
              <ProductCard key={index} product={product} />
          ))}
        </div>
        { terms.length > 0 && (
          <div className="next-terms-row">  
            {terms.map((term, index) => (
              <p key={index} className="next-terms">{term}</p>
            ))}
          </div>
        )}
      </div>
      <div className="container next-features-container">
        <RowHeader title="Easy to get started, just as easy to use" eyebrow="Product features" />
        <ProductFeaturesTabset features={features} />
      </div>
      <div className="container faq-container">
        <RowHeader title="Frequently Asked Questions" />
        <FAQ faqs={faqs} />
      </div>
      <div className="container">
        <RowHeader title="Get more than just great software" subtitle="As a member of the Saiste community, you'll enjoy benefits that help you and your business by connecting with brilliant experts and industry peers." />
        <div className="next-benefits-row">
          {benefits.map((benefit, index) => (
            <BenefitTile key={index} benefit={benefit} />
          ))}
        </div>
      </div>
      <ExitIntentModal data={exitIntentModalData} />
    </div>
  )
}

export default SbcaPage;