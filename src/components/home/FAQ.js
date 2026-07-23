"use client";

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      question: "How do students access lecture materials?",
      answer:
        "Students can access lecture notes and videos after their payments have been verified and approved by the school administrator.",
    },
    {
      question: "Can lecturers upload lecture videos and notes?",
      answer:
        "Yes. Lecturers can upload lecture notes, videos, assignments, and other academic materials for students.",
    },
    {
      question: "Can one institution have multiple administrators?",
      answer:
        "Yes. Institutions can create multiple administrators depending on the size and needs of the school.",
    },
    {
      question: "How are student payments verified?",
      answer:
        "Students upload payment receipts, which are reviewed by school administrators before approval or rejection.",
    },
    {
      question: "Will receipts be generated automatically?",
      answer:
        "Yes. Approved payments automatically generate downloadable receipts containing student and payment details.",
    },
    {
      question: "Is JMEdusphere limited to one institution?",
      answer:
        "No. JMEdusphere is a multi-institution platform designed to support universities, polytechnics, colleges of education, and other higher learning institutions, each with its own independent management and users.",
    },
    {
      question: "Does JMEdusphere support postgraduate studies?",
      answer:
        "Yes. The platform supports Undergraduate, PGD, Masters, and PhD programmes with their various sessions and semesters.",
    },
  ];

  return (
    <section
      id="faq"
      className="relative py-24 bg-white overflow-hidden"
    >

      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20"></div>
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-purple-700 font-semibold uppercase">
            Frequently Asked Questions
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Got Questions?
          </h2>

          <p className="mt-5 text-lg text-gray-600 leading-8 max-w-2xl mx-auto">
            Find answers to some common questions about JMEdusphere.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-5">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
                  className="w-full flex justify-between items-center p-6 text-left bg-white hover:bg-purple-50 transition-all duration-300"
              >
                <span className="font-bold text-lg text-gray-900">
                  {faq.question}
                </span>

                {open === index ? (
                  <FaMinus className="text-purple-700 cursor-pointer text-lg transition-transform duration-300" />
                ) : (
                  <FaPlus className="text-purple-700 cursor-pointer text-lg transition-transform duration-300" />
                )}
              </button>

              {open === index && (
                <div className="px-6 pb-6 text-gray-600 leading-8 text-justify">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}