import React from 'react'

const CustomerLogos = ({logos, theme="dark"}) => {
  return (
    <div className={`next-customer-logos-section ${theme}`}>
      <h2>Over 2 million businesses trust Saiste</h2>
      <div className="next-customer-logos-container">
          {logos.map((logo, index) => (
              <div key={index} className='next-customer-logo'>
                  <img src={logo.src} alt={logo.alt} />
              </div>
          ))}
      </div>
    </div>
  )
}

export default CustomerLogos