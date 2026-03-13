// src/assets/chatbotData.js

const chatbotData = [
  // General & Greetings
  { q: 'hello', a: 'Hello! I\'m ISAC, your AI assistant. How can I help you today?' },
  { q: 'hi', a: 'Hi there! I\'m here to guide you through our services. What\'s on your mind?' },
  { q: 'help me', a: 'Of course! I can provide a website guide, answer common questions, or help you connect with our team.' },
  { q: 'thank you', a: 'You\'re welcome! Feel free to ask if you have any other questions.' },
  { q: 'bye', a: 'Goodbye! Feel free to reach out if you need any more assistance.' },
  
  // Custom Website-specific FAQs
  { 
    q: 'how to join as talent', 
    a: 'To join our team as a gig worker or intern, you need to apply by filling out our Join Talent form. After that, you will be contacted to proceed with verification and training.',
    cta: { text: "Go to Join as Talent Form", link: "/join-as-talent" }
  },
  { 
    q: 'how to team up', 
    a: 'To request a proposal for your business, please fill out our Team-Up Request form on the website. An expert will get back to you shortly.',
    cta: { text: "Go to Team-Up Request Form", link: "/team-up-request" }
  },
  { q: 'about website', a: 'Our website serves as a platform to connect innovative businesses with top talent. We offer a variety of services, including HR, software development, and AI solutions.' },
  { 
    q: 'what services you provide', 
    a: 'We provide a wide range of services, including staffing, recruitment, consulting, website/software development, and AI-driven solutions. You can explore all our services on the Services page.',
    cta: { text: "Explore Our Services", link: "/services" }
  },
  { 
    q: 'procedure to contact you', 
    a: 'The best way to contact us is through our Contact page. You can fill out the form, and a member of our team will get back to you. Our email and phone number are also available on the page.',
    cta: { text: "Go to Contact Page", link: "/contact" }
  },
  { q: 'what is innovative staffing', a: 'Innovative Staffing Solutions redefines recruitment by bridging businesses with a talented pool of gig workers, interns, and professionals to build stronger teams.' },
  
  // General FAQs (from your previous data)
  { q: 'verify business account', a: 'To verify your business account, you will need to sign a Letter of Agreement based on your business type and specific requirements. Verification is typically completed within 24–48 hours, and all your information is kept strictly confidential and secure.' },
  { q: 'documents required for verification', a: 'Signing the official agreement document is mandatory to complete verification.' },
  { q: 'verification time', a: 'Verification is typically completed within 24–48 hours.' },
  { q: 'business information secure', a: 'Yes. All business information is kept strictly confidential and secure.' },
  
  { q: 'payment methods', a: 'We accept UPI, RTGS, NEFT, Cash, Cheque, and Demand Draft (DD).' },
  { q: 'refunds or cancellations', a: 'All fees are non-refundable, unless otherwise stated in a signed contract.' },
  { q: 'hidden charges', a: 'There are no hidden charges. Transaction-based deductions may apply depending on the mode of payment.' },
  { q: 'pay in installments', a: 'Yes. We offer subscription-based payment options: Monthly, Three months, Six months, and Yearly. These are available for both project-based and subscription-based services.' },
  
  { q: 'nda before hiring', a: 'Yes. All projects require a signed NDA for confidentiality. We follow a standard NDA format for all clients.' },
  { q: 'project details confidential', a: 'Yes. We ensure complete confidentiality for all client projects.' },
  { q: 'custom nda', a: 'No. We follow a standard NDA format for all clients.' },
  { q: 'handle sensitive information', a: 'All sensitive data is stored securely and only accessible to authorized personnel involved in the project.' },
  
  // Add more Q&A pairs as needed
];

export default chatbotData;