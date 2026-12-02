"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { AccordionFaq } from '../types';

type AccordionPanelProps = {
  faq: AccordionFaq;
};

const AccordionPanel = ({ faq }: AccordionPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className={`next-accordion-panel ${isOpen ? "open" : ""}`}>
        <div className="next-accordion-header" onClick={toggleAccordion}>
            <h3 className='next-accordion-title'>
                <button className="next-accordion-toggle">{faq.question}</button>
                {isOpen ? <FaChevronUp className="next-accordion-icon"/> : <FaChevronDown className="next-accordion-icon"/>}
            </h3>
        </div>
        <div className="next-accordion-content">
            {faq.answer.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
        </div>
    </div>
  )
}

export default AccordionPanel;
