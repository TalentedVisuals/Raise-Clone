import React, { useState } from "react";
import style from "./Faq.module.css";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "How can Raise help my recruitment businesses?",
      answer:
        "Raise powers contract-focused recruitment businesses, providing fast, flexible and affordable funding. Raise acts as an extension of your team, enabling you to focus on building your business by removing the operational challenges that come with placements, timesheets, approvals and invoicing.",
    },
    {
      question: "How does Raise differ from other invoice finance providers?",
      answer:
        "Raise looks at each customer on an individual basis, to really understand the specific needs. By really understanding our customers and their needs, we're able to offer the best funding options, remove all the admin, and help them focus on growth.",
    },
    {
      question: "Does Raise fund 100% of the invoice?",
      answer:
        "Raise funds 100% of the gross invoice value. Raise pays the worker directly (or their umbrella), and pays the agency their commission on a weekly basis.",
    },
    {
      question: "Does Raise fund permanent placements?",
      answer:
        "Yes, Raise can fund permanent invoices on a case by case basis (although there will need to be a blend). Raise is proud to be one of only a few in the market that supports permanent and statement of work placements.",
    },
    {
      question: "What currencies does Raise support?",
      answer:
        "Raise primarily funds GBP, USD, EUR and AUD. But can support others by request.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className={style.faqContainer}>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className={`faq-box ${activeIndex === index ? "active" : ""}`}
        >
          <div className={style.faqQuestion} onClick={() => toggleFAQ(index)}>
            <span className={style.faqtext}>{faq.question}</span>
            <div className={style.faqicon}>
              <div className={style.horizontalw}></div>
              <div
                className={`${style.vertical} ${
                  activeIndex === index ? style.hidden : ""
                }`}
              ></div>
            </div>
          </div>
          <div
            className={`${style.faqanswer} ${
              activeIndex === index ? style.open : ""
            }`}
          >
            {faq.answer}
          </div>
        </div>
      ))}
    </div>
  );
}
