"use client";

import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import TestimonialSlide from './TestimonialSlide';
import { Testimonial } from '../types';
import {useState} from 'react';

const TestimonialSlider = ({testimonials}: {testimonials: Testimonial[]}) => {
    const [visibleIndex, setVisibleIndex] = useState(0);

    return (
        <div className = "next-testimonial-slider-container container">
            <div className="next-testimonial-slider-controls">
                <button className="next-testimonial-slider-prev" onClick={() => setVisibleIndex((visibleIndex - 1 + testimonials.length) % testimonials.length)}><FaArrowLeftLong /></button>
                <button className="next-testimonial-slider-next" onClick={() => setVisibleIndex((visibleIndex + 1) % testimonials.length)}><FaArrowRightLong /></button>
            </div>
            <div className="next-testimonial-slider">
            {/* Testimonial slider content goes here */}
                {testimonials.map((testimonial, index) => (
                    <TestimonialSlide key={index} testimonial={testimonial} isVisible={index === visibleIndex} />
                ))}
            </div>
            <ul className="next-testimonial-slider-dots">   
                {testimonials.map((_, index) => (
                    <li key={index} className={`next-testimonial-slider-dot ${index === visibleIndex ? 'active' : ''}`} onClick={() => setVisibleIndex(index)}></li>
                ))}
            </ul>
        </div>
    );
};

export default TestimonialSlider;