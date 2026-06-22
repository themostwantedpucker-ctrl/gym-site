import React, { useState } from 'react';

const faqData = [
  {
    question: 'How much is membership?',
    answer: 'We offer competitive tiered pricing packages suited to your routine. See our plan structure above for specifics.',
  },
  {
    question: 'Do you offer personal training?',
    answer: 'Yes, dedicated custom training programs are accessible through individual tiers or via single program add-ons.',
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="container">
      <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
      <div className="faq-max">
        {faqData.map((item, index) => (
          <div
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            key={index}
          >
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              {item.question}
              <span>{activeIndex === index ? '-' : '+'}</span>
            </div>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;