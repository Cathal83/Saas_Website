import React from 'react'

import RowHeader from '@/app/components/RowHeader';
import ProductHeroBanner from '@/app/components/ProductHeroBanner';
import ProductCard from '@/app/components/ProductCard';
import FAQ from '@/app/components/FAQ'
import ExitIntentModal from '@/app/components/ExitIntentModal';
import BenefitTile from '@/app/components/BenefitTile';
import ComparisonTable from '@/app/components/ComparisonTable';

import { SBCPproducts as products, SBCPTerms as terms, SBCPfaqs as faqs, SBCPExitIntentModalData as exitIntentModalData, SBCPBenefits as benefits, SBCPComparison as comparison } from '@/app/data/sbcpData';

export const metadata = {
    title: "SBCP Page",
    description: "This is the SBCP page",
};

const HeroBannerData = {
    title: "Effortless cloud-based payroll starts with Saiste                    ",
    subtitle: "Efficiently process your pay run, and manage everything from a single platform. Take control anytime, anywhere with Saiste Payroll.",
    heroUI: "https://www.sage.com/en-ie/-/media/images/sagedotcom/master/products/sage200/ie/a-solution-that-grows-with-you-en-ie.png?h=438&iar=0&w=785&hash=F6D1C9FAEF9DC48DE12D509DF6D76031"
}

const SbcpPage = () => {

  return (
    <div>
      <ProductHeroBanner 
        title={HeroBannerData.title} 
        subtitle={HeroBannerData.subtitle} 
        heroUI={HeroBannerData.heroUI} 
      />
      <div className="container">

          <RowHeader title="Plans to support you and your business" subtitle="Get full access to your product, and upgrade or cancel at any time. No long-term contracts, commitments or hidden fees." />
          <div className="product-card-row" id="pricing">
            {products.map((product, index) => (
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
      <div className="container faq-container">
        <RowHeader title="Frequently Asked Questions" subtitle="" />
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
      <div className="container">
        <RowHeader title="Not to brag..." subtitle="Saiste has more features than competitors" />
        <ComparisonTable comparison={comparison} />
      </div>
      <ExitIntentModal data={exitIntentModalData} />
    </div>
  )
}

export default SbcpPage