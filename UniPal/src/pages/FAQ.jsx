// eslint-disable-next-line no-unused-vars
import React, { useState } from 'react';

export const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  // Frequently Asked Questions (FAQs)
  const faqs = [
    {
      question: "How do I register on UniPal?",
      answer:
        "You can sign up by providing your email address, setting up a password, and completing your profile information including your university details.",
    },
    {
      question: "Can I rate my professors on UniPal?",
      answer:
        "Yes, you can rate professors based on your experience with them and share your feedback with others to help them in course selection.",
    },
    {
      question: "How can I find course-specific resources?",
      answer:
        "You can search for courses on the platform, and for each course, you will find a list of relevant online resources shared by the community.",
    },
    {
      question: "Is there a mentorship program?",
      answer:
        "Yes, UniPal allows mentors to create profiles and connect with students seeking guidance in their academic and career development.",
    },
    {
      question: "Can I donate old books?",
      answer:
        "Yes, UniPal facilitates a book donation feature where students can donate books to others who are in need.",
    },
    {
      question: "How do I search for courses on UniPal?",
      answer:
        "You can use the search bar on the platform to search for courses by name or code. You will also find recommendations based on your interests and study areas.",
    },
    {
      question: "Can I upload study materials or notes to UniPal?",
      answer:
        "Yes, UniPal allows users to upload their own study materials and notes to share with the community, helping others who are looking for resources.",
    },
    {
      question: "How do I report inappropriate content?",
      answer:
        "If you come across inappropriate content, you can report it directly through the platform by clicking the 'Report' button next to the content, and it will be reviewed by our team.",
    },
    {
      question: "Can I access UniPal on my mobile device?",
      answer:
        "Yes, UniPal is designed to be mobile-responsive, allowing you to access all features seamlessly from your smartphone or tablet.",
    },
    {
      question: "How do I connect with other students on UniPal?",
      answer:
        "You can connect with other students by joining discussion forums, posting questions, or engaging in mentorship programs where you can directly message and interact with fellow users.",
    },
    {
      question: "How can I become a mentor on UniPal?",
      answer:
        "To become a mentor, you can create a mentor profile, highlight your academic and professional experiences, and start offering guidance to students in need of mentorship.",
    },
  ];

  // Handle toggle of the answer visibility
  const toggleAnswer = (index) => {
    setActiveIndex(index === activeIndex ? null : index); // Toggle visibility
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 p-4">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-700 self-center pt-4 sm:pt-8">
        Frequently Asked Questions
      </h1>

      <div className="space-y-4 mt-6">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-4">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleAnswer(index)}
            >
              <h2 className="text-lg font-medium text-gray-800">{faq.question}</h2>
              <span className="text-gray-600">{activeIndex === index ? "−" : "+"}</span>
            </div>
            {activeIndex === index && (
              <p className="mt-2 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
  
};
export default FAQ;