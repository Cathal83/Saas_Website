export type AccordionFaq = {
  question: string;
  answer: string[];
};

export type SBCproduct = {
 title: string;
 subtitle: string;
 users: string;
 ctaStyle: string;
 price: number;
 currency: string;
 savingsText: string;
 savingsAmount: number;
 features: string[];
 compatability: string[];
 showModal: boolean;
 addonProduct: string;
 recommended: boolean;
}

export type ComparisonRow = {
  feature: string;
  Sage: boolean;
  Xero: boolean;
  Quickbooks: boolean;
};

export type Testimonial = {
  content: string;
  author: string;
  imageUrl: string;
};