import { Testimonial } from '../types';

const TestimonialSlide = ({testimonial, isVisible}: {testimonial: Testimonial, isVisible: boolean}) => {
    return (
        <div className={`next-testimonial-slide ${isVisible ? 'visible' : 'hidden'}`}>
            <div className="next-testimonial-slide-content">
                <img src="https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/over%20dark/quotation-mark.svg?iar=0&hash=4B79B39C7C843F6B4FB299F924E1A09E" alt=""/>
                <p>{testimonial.content}</p>
                <p><strong>{testimonial.author}</strong></p>
            </div>
            <div className="next-testimonial-slide-image" style={{ backgroundImage: `url(${testimonial.imageUrl})` }}>
                
            </div>
        </div>
    );
};

export default TestimonialSlide;