import AccordionPanel from './AccordionPanel';
import { AccordionFaq } from '../types';

type FAQProps = {
  faqs: AccordionFaq[];
};

const FAQ = ({faqs}: FAQProps) => {
  return (
        <div className="faq-row">
            <div className="next-accordion-container">
                {faqs.map((faq, index) => (
                    <AccordionPanel key={index} faq={faq} />
                ))}
            </div>
        </div>
    )
}

export default FAQ