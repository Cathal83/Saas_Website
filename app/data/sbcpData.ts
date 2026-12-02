import { SBCproduct } from '../types';

export const SBCPproducts: SBCproduct[] = [
  {
    title: "Payroll Essentials",
    subtitle: "Entry level payroll for your small business to pay people on time.",
    users: "",
    ctaStyle: "secondary",
    price: 20,
    currency: "EUR",
    savingsText: "90% off for 6 months",
    savingsAmount: 108,
    features: [
      "Complete a pay run in 4 simple steps", 
      "Employees self-serve payslips and P60s", 
      "Automatic pension enrolment", 
      "Employee records and essential HR tasks",
      "Track and manage employee holidays"
    ],
    compatability: ["ios", "android"],
    showModal: true,
    addonProduct: 'sbca', 
    recommended: false
  },
  {
    title: "Payroll Standard",
    subtitle: "Advanced payroll with core HR capabilities to support your growing business",
    users: "",
    ctaStyle: "primary",
    price: 40,
    currency: "EUR",
    savingsText: "90% off for 6 months",
    savingsAmount: 216,
    features: [
      "Complete a pay run in 1 step with Enhanced Pay Run", 
      "Manage timesheets and overtime online", 
      "Run reports to see timesheet status", 
      "Personalised portal for onboarding", 
      "Build your company's org chart", 
      "Automate approval workflows and actions", 
      "Track all leave and absence types", 
    ],
    compatability: ["ios", "android"],
    showModal: true,
    addonProduct: 'sbca', 
    recommended: true
  },
    {
    title: "Payroll Premium",
    subtitle: "Advanced payroll with core HR capabilities to support your growing business",
    users: "",
    ctaStyle: "secondary",
    price: 60,
    currency: "EUR",
    savingsText: "90% off for 6 months",
    savingsAmount: 324,
    features: [
      "Log time per project or per day", 
      "Manage shifts in schedule planning", 
      "Shift scheduling made easy", 
      "Submit and approve employee expenses over mobile",  
    ],
    compatability: ["ios", "android"],
    showModal: true,
    addonProduct: 'sbca', 
    recommended: false   
  }
];


export const SBCPTerms = [
  "*Get 90% off for 3 months, then €19/€37 + VAT/mo (tier depending). Terms and conditions apply.",
  "*Starting at 5 employees for €1.40 (offer price when coupled with Saiste Accounting) per month + VAT with the option to add employee tiers for up to 100 employees. RRP from €14 + VAT per month (after offer)."
]


export const SBCPfaqs = [
  {
    question: "What is Saiste payroll and who is it for?",
    answer: [
      `Saiste Payroll is a cloud-based payroll software, meaning you can access it online any time, anywhere. It allows you to quickly and easily create employee records and pay your people in four simple steps. You can create payments and deductions, accurately calculate PAYE, PRSI and USC, before creating payslips for your employees and submitting your payroll information to Revenue.`,
      `It's designed for businesses of up to 100 employees operating in any industry, including professional services, construction and retail.`,
      `You can use Saiste Payroll either by yourself or with collaborators, it's easy to give access to your Accountant. You don't need any previous experience with payroll software to get started, you'll be guided all the way. You can also add additional features like support for accounting.`
    ]
  },
  {
    question: "What operating system is Saiste Payroll compatible with?",
    answer: [
      `Saiste Payroll works on any PC or laptop (including MAC and Windows), any smartphone (such as iPhones and Android phones), and any tablet device (such as iPads or Android tablets).`,
      `Because Saiste Payroll works in the cloud, you don't have to install anything - you simply access the product through your internet browser.`,
      `Your data is always protected by bank-level security and is automatically backed up in the cloud. You never have to worry about losing any of your work if your internet connection goes down.`
    ]
  },
    {
    question: "How do I access the 24/7 support available for Saiste Payroll customers?",
    answer: [
      `You will get free, award-winning support by phone, email, online chat, and live online Q&As.`,
      `We also offer support channels on Twitter and YouTube. We are committed to providing you with world-class support for Saiste Payroll at every step of your business journey.`
    ]
  },
];

export const  SBCPExitIntentModalData = {
    title: "Wait! You might be missing out on a great deal...",
    subtitle: [`We have a special offer for you.`, `<strong>Get 90% off for 6 months on our Payroll plans.</strong>`, `Limited time offer.` ], 
    primaryCTA: "Get the Offer",
    secondaryCTA: "No Thanks",
    image: "https://cdn.optimizely.com/img/26973811017/859d15c0c5b34417b48a34c7544c09d8.png"
}

export const SBCPBenefits = [
  {
    title: `Award-winning support`,
    description: `Experts on hand helping you get the most out of your software so you can be more productive.`,
    icon: 'https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/spot%20icons%20over%20light/support%20team.svg?iar=0&hash=592C2646DBB369EB57601CF06CA6556F'
  },
    {
    title: `Member Masterclass`,
    description: `Dip into talks and articles from the world's leading experts to help with business challenges, like using innovation to create impact.`,
    icon: 'https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/spot%20icons%20over%20light/webinars.svg?iar=0&hash=28AA80989382BE5F76F652BBAA3D5D43'
  },
    {
    title: `Community Hub`,
    description: `A trusted space where Saiste users connect, collaborate, and grow. Share your insights, find solutions, stay up to date, and get the most out of Saiste. ` ,
    icon: 'https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/spot%20icons%20over%20light/coffee.svg?iar=0&hash=ED70508ACAB54791D737BE1857CEA5CD'
  },
    {
    title: `Business advice`,
    description: `Access a wealth of practical advice on a range of business topics.` ,
    icon: 'https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/spot%20icons%20over%20light/guiding%20light.svg?iar=0&hash=D0C7166AB69082F157D1B80399E5B50C'
  },
    {
    title: `Learning`,
    description: `Master the full power of your software with comprehensive learning resources.` ,
    icon: 'https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/spot%20icons%20over%20light/knowledge%20base.svg?iar=0&hash=0F443BBF7C0E11EF65FB597CCF698220'
  },
    {
    title: `Software certification`,
    description: `Take courses, earn certifications and stand out from the crowd..` ,
    icon: 'https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/spot%20icons%20over%20light/support%20team.svg?iar=0&hash=592C2646DBB369EB57601CF06CA6556F'
  }
];

export const SBCPComparison = [
  { feature: 'Core cloud accounting features', 'Sage': true, 'Xero': true, 'Quickbooks': true },
  { feature: 'Telephone and online support', 'Sage': true, 'Xero': false, 'Quickbooks': true },
  { feature: 'Audit trails', 'Sage': true, 'Xero': false, 'Quickbooks': true },
  { feature: 'Bank feeds for main Irish banks*', 'Sage': true, 'Xero': false, 'Quickbooks': true },
  { feature: 'Unlimited users', 'Sage': true, 'Xero': true, 'Quickbooks': false },
  { feature: 'Unlimited transactions & chart of accounts', 'Sage': true, 'Xero': false, 'Quickbooks': false },
  { feature: 'Advanced views for accountants and bookkeepers', 'Sage': true, 'Xero': false, 'Quickbooks': false },
  { feature: 'Built-in GDPR compliance', 'Sage': true, 'Xero': false, 'Quickbooks': false }
];