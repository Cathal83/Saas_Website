import React from 'react'

const ProductHeroBanner = ({title, subtitle, heroUI}) => {
  return (
    <div className='next-product-hero-banner'>
        <div className="container">
            <div className='next-product-hero-banner-container'>
                <div className='next-product-hero-content next-flex-item'>
                    <h1>{title}</h1>
                    <p>{subtitle}</p>
                </div>
                <div className='next-product-hero-ui next-flex-item'>
                    <img src={heroUI} alt={title} />
                </div> 
            </div>
        </div>
    </div>
  )
}

export default ProductHeroBanner