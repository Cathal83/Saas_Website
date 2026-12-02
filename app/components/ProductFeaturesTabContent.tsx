'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ProductFeaturesTabContent = ({ feature, isActive }) => {
  const pathname = usePathname();
  
  return (
    <div className={`next-tab-content ${isActive ? "active" : ""}`}>
        <div className="next-tab-content-text">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
            <Link href={`${pathname}/features`} className="next-cta-button next-cta-tertiary">View all features</Link>
        </div>
        <div className="next-tab-content-image">
          <img src={feature.image} alt={feature.title} />
        </div>
    </div>
  )
}

export default ProductFeaturesTabContent;