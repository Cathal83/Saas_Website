import React from 'react'

import Link from 'next/link'

const HeroBanner = ({title, subtitle}) => {
  return (
    <div className='next-hero-banner'>
      <h1>{title}</h1>
      <p>{subtitle}</p>

      <div className="next-hero-banner-cards">
        <div className="next-hero-banner-card">
          <h3>Saiste Accounting</h3>
          <p>Manage invoicing, cash flow, tax, payments and more from anywhere, from any online device.</p>
          <Link href="/products/sbca">Learn More</Link>
          <img src="https://www.sage.com/en-ie/-/media/new-brand/product%20ui/ie/pngs/micro-ui-no-shadow/micro-ui-accounting-ie.png?h=480&iar=0&w=760&hash=10EAD4B6C099E8881965AF1C68A115C3" alt="Saiste Accounting" />
        </div>
        <div className="next-hero-banner-card">
          <h3>Saiste Payroll</h3>
          <p>Pay your people securely, accurately and compliantly every time.</p>
          <Link href="/products/sbcp">Learn More</Link>
          <img src="https://www.sage.com/en-ie/-/media/new-brand/product%20ui/ie/pngs/micro-ui-no-shadow/micro-ui-small-payroll-ie.png?h=480&iar=0&w=760&hash=1B6C3A3784ED2382258875A9AD5B5D40" alt="Saiste Payroll" />
        </div>
      </div>
    </div>
  )
}

export default HeroBanner