"use client";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import Image from "next/image";
import { FaEnvelope } from "react-icons/fa";

import BackToTop from "@/components/home/BackToTop";
import AIAssistant from "@/components/ai/AIAssistant";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactPage() {
    const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.fullName.trim() ||
    !formData.email.trim() ||
    !formData.subject ||
    !formData.message.trim()
  ) {
    toast.error("Please fill in all required fields.");
    return;
  }

  try {
    setIsSubmitting(true);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to send enquiry.");
    }

    toast.success(
      "Enquiry sent successfully! We'll respond within 24 hours."
    );

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

  } catch (error) {
    console.error(error);

    toast.error(
      error.message || "Unable to send enquiry. Please try again."
    );

  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <>
      <Navbar />

      <main className="bg-white">

        {/* ================= HERO ================= */}

<section
  className="relative min-h-screen flex items-center bg-cover bg-center"
  style={{
    backgroundImage: "url('/contact/hero.jpg')",
  }}
>

  <div className="absolute inset-0 bg-black/70"></div>

  <div
    className="relative z-10 max-w-7xl mx-auto px-6 w-full"
    data-aos="fade-right"
  >

    <span className="uppercase tracking-[4px] text-purple-300 font-semibold">
      CONTACT US
    </span>

    <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white leading-tight">
      We'd Love To Hear From You
    </h1>

    <p className="mt-8 text-xl text-gray-200 leading-9 max-w-3xl">
      Whether you're a student, lecturer, institution, or simply
      interested in JMEdusphere, our team is always ready to help.
      Reach out and let's build the future of education together.
    </p>

    <div className="mt-10 flex flex-wrap gap-5">

      <Link
        href="#contact-form"
        className="bg-purple-700 hover:bg-purple-800 px-8 py-4 rounded-2xl font-semibold text-white transition"
      >
        Send a Message
      </Link>

      <Link
        href="/student/register"
        className="border-2 border-white text-white hover:bg-white hover:text-purple-700 px-8 py-4 rounded-2xl font-semibold transition"
      >
        Create Account
      </Link>

    </div>

  </div>

</section>

        {/* ================= CONTACT CARDS ================= */}

<section className="py-24 bg-gray-50">

  <div className="max-w-7xl mx-auto px-6">

    {/* Section Heading */}

    <div
      className="text-center max-w-3xl mx-auto"
      data-aos="fade-up"
    >

      <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
        GET IN TOUCH
      </span>

      <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-gray-900">
        Let's Start a Conversation
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Have a question, need assistance, or interested in bringing
        JMEdusphere to your institution? Our team is ready to help.
      </p>

    </div>


    {/* Contact Cards */}

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-16">


      {/* Phone */}

      <div
        data-aos="fade-up"
        className="group bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >

        <div className="mx-auto w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-2xl group-hover:bg-purple-700 group-hover:text-white transition-all duration-300">

          📞

        </div>

        <h3 className="mt-6 text-xl font-bold text-gray-900">
          Phone
        </h3>

        <p className="mt-3 text-gray-600">
          Speak directly with our support team.
        </p>

        <a
          href="tel:+2340000000000"
          className="inline-block mt-5 text-purple-700 font-semibold hover:text-purple-900 transition"
        >
          +234 XXX XXX XXXX
        </a>

      </div>


      {/* Email */}

      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="group bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >

        <div className="mx-auto w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-2xl group-hover:bg-purple-700 group-hover:text-white transition-all duration-300">

          ✉️

        </div>

        <h3 className="mt-6 text-xl font-bold text-gray-900">
          Email
        </h3>

        <p className="mt-3 text-gray-600">
          Send us your questions and enquiries.
        </p>

        <a
          href="mailto:info@jmedusphere.com"
          className="inline-block mt-5 text-purple-700 font-semibold hover:text-purple-900 transition break-all"
        >
          info@jmedusphere.com
        </a>

      </div>


      {/* Office */}

      <div
        data-aos="fade-up"
        data-aos-delay="200"
        className="group bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >

        <div className="mx-auto w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-2xl group-hover:bg-purple-700 group-hover:text-white transition-all duration-300">

          📍

        </div>

        <h3 className="mt-6 text-xl font-bold text-gray-900">
          Our Office
        </h3>

        <p className="mt-3 text-gray-600">
          Visit our office for business enquiries.
        </p>

        <p className="mt-5 text-purple-700 font-semibold">
          Nigeria
        </p>

      </div>


      {/* Working Hours */}

      <div
        data-aos="fade-up"
        data-aos-delay="300"
        className="group bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >

        <div className="mx-auto w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-2xl group-hover:bg-purple-700 group-hover:text-white transition-all duration-300">

          🕐

        </div>

        <h3 className="mt-6 text-xl font-bold text-gray-900">
          Working Hours
        </h3>

        <p className="mt-3 text-gray-600">
          Our support team is available during business hours.
        </p>

        <p className="mt-5 text-purple-700 font-semibold">
          Mon – Fri: 8:00 AM – 5:00 PM
        </p>

      </div>

    </div>

  </div>

</section>

        {/* ================= CONTACT FORM ================= */}

<section id="contact-form" className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-16 items-start">

      {/* ================= LEFT CONTENT ================= */}

      <div data-aos="fade-right">

        <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
          SEND US A MESSAGE
        </span>

        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Tell Us How We Can Help
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-8">
          Whether you have a question about JMEdusphere, need technical
          assistance, or want to discuss bringing our platform to your
          institution, we're here to help.
        </p>

        {/* Contact Reasons */}

        <div className="mt-10 space-y-6">

          <div className="flex gap-5">

            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
              🎓
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Institution Partnerships
              </h3>

              <p className="mt-1 text-gray-600 leading-7">
                Interested in bringing JMEdusphere to your school,
                college, university, or training centre?
              </p>
            </div>

          </div>


          <div className="flex gap-5">

            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
              💬
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900">
                General Enquiries
              </h3>

              <p className="mt-1 text-gray-600 leading-7">
                Have a question about our platform, features,
                services, or account options?
              </p>
            </div>

          </div>


          <div className="flex gap-5">

            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
              🛠️
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Technical Support
              </h3>

              <p className="mt-1 text-gray-600 leading-7">
                Experiencing a problem with your account or
                need assistance using the platform?
              </p>
            </div>

          </div>

        </div>

      </div>


      {/* ================= FORM ================= */}

      <div
        id="contact-form"
        data-aos="fade-left"
        className="bg-gray-50 rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100"
      >

        <h3 className="text-2xl font-bold text-gray-900">
          Send an Enquiry
        </h3>

        <p className="mt-2 text-gray-600">
          Fill in the form below and our team will get back to you.
        </p>


        <form onSubmit={handleSubmit} className="mt-8 space-y-6">

  {/* Full Name */}
  <div>
    <label
      htmlFor="fullName"
      className="block text-sm font-semibold text-gray-700 mb-2"
    >
      Full Name
    </label>
    <div className="relative">
                    
                                    <FaEnvelope
                                      className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

    <input
      id="fullName"
      name="fullName"
      type="text"
      value={formData.fullName}
      onChange={(e) =>
        setFormData({
          ...formData,
          fullName: e.target.value,
        })
      }
      placeholder="Enter your full name"
      className="w-full h-14 rounded-xl border border-gray-300 bg-white pl-12 pr-5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
                
    />
    </div>
  </div>

  {/* Email */}
  <div>
    <label
      htmlFor="email"
      className="block text-sm font-semibold text-gray-700 mb-2"
    >
      Email Address
    </label>

    <input
      id="email"
      name="email"
      type="email"
      value={formData.email}
      onChange={(e) =>
        setFormData({
          ...formData,
          email: e.target.value,
        })
      }
      placeholder="you@example.com"
      className="w-full border-2 border-gray-200 bg-white rounded-xl px-4 py-3.5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
    />
  </div>

  {/* Phone */}
  <div>
    <label
      htmlFor="phone"
      className="block text-sm font-semibold text-gray-700 mb-2"
    >
      Phone Number
      <span className="font-normal text-gray-400"> (Optional)</span>
    </label>

    <input
      id="phone"
      name="phone"
      type="tel"
      value={formData.phone}
      onChange={(e) =>
        setFormData({
          ...formData,
          phone: e.target.value,
        })
      }
      placeholder="+234..."
      className="w-full border-2 border-gray-200 bg-white rounded-xl px-4 py-3.5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
    />
  </div>

  {/* Subject */}
  <div>
    <label
      htmlFor="subject"
      className="block text-sm font-semibold text-gray-700 mb-2"
    >
      Subject
    </label>

    <select
      id="subject"
      name="subject"
      value={formData.subject}
      onChange={(e) =>
        setFormData({
          ...formData,
          subject: e.target.value,
        })
      }
      className="w-full border-2 border-gray-200 bg-white rounded-xl px-4 py-3.5 text-gray-800 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
    >
      <option value="" disabled>
        Select an enquiry type
      </option>

      <option value="General Enquiry">
        General Enquiry
      </option>

      <option value="Institution Partnership">
        Institution Partnership
      </option>

      <option value="Technical Support">
        Technical Support
      </option>

      <option value="Account Assistance">
        Account Assistance
      </option>

      <option value="Other">
        Other
      </option>
    </select>
  </div>

  {/* Message */}
  <div>
    <label
      htmlFor="message"
      className="block text-sm font-semibold text-gray-700 mb-2"
    >
      Message
    </label>

    <textarea
      id="message"
      name="message"
      rows="6"
      value={formData.message}
      onChange={(e) =>
        setFormData({
          ...formData,
          message: e.target.value,
        })
      }
      placeholder="How can we help you?"
      className="w-full border-2 border-gray-200 bg-white rounded-xl px-4 py-3.5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition resize-none"
    />

  </div>

  {/* Submit */}
  <button
    type="submit"
    disabled={isSubmitting}
    className={`w-full py-4 rounded-xl font-bold transition duration-300 shadow-lg ${
      isSubmitting
        ? "bg-gray-400 cursor-not-allowed text-white"
        : "bg-purple-700 hover:bg-purple-800 text-white hover:shadow-xl"
    }`}
  >
    {isSubmitting ? "Sending..." : "Send Message"}
  </button>

</form>

      </div>

    </div>

  </div>

</section>

        {/* ================= FAQ ================= */}

<section className="py-24 bg-gray-50">

  <div className="max-w-4xl mx-auto px-6">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >

      <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
        FREQUENTLY ASKED QUESTIONS
      </span>

      <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-gray-900">
        Questions? We've Got Answers.
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Find answers to some of the most common questions about
        JMEdusphere and our services.
      </p>

    </div>


    {/* FAQ List */}

    <div className="mt-14 space-y-4">

      {/* FAQ 1 */}

      <FAQItem
        question="What is JMEdusphere?"
        answer="JMEdusphere is a modern digital education platform designed to connect students, lecturers, parents, and educational institutions through intelligent learning and academic management tools."
      />


      {/* FAQ 2 */}

      <FAQItem
        question="Who can use JMEdusphere?"
        answer="JMEdusphere is designed for students, lecturers, school administrators, parents, colleges, universities, schools, and other educational or training institutions."
      />


      {/* FAQ 3 */}

      <FAQItem
        question="Can my institution join JMEdusphere?"
        answer="Yes. Schools, colleges, universities, and training centres can partner with JMEdusphere to manage their academic activities, users, learning resources, payments, communication, and other institutional processes."
      />


      {/* FAQ 4 */}

      <FAQItem
        question="Does JMEdusphere provide AI-powered learning?"
        answer="Yes. JMEdusphere includes an AI assistant designed to provide students and users with quick assistance, learning support, and information about the platform."
      />


      {/* FAQ 5 */}

      <FAQItem
        question="How can students create an account?"
        answer="Students can create an account through the registration page. After completing the registration process, they can log in and access the features available to them."
      />


      {/* FAQ 6 */}

      <FAQItem
        question="How can I contact JMEdusphere?"
        answer="You can contact our team through the contact form on this page or through the official contact details provided above. Our team will review your enquiry and respond as soon as possible."
      />


      {/* FAQ 7 */}

      <FAQItem
        question="Is JMEdusphere suitable for multiple campuses?"
        answer="Yes. The platform can be structured to support institutions with multiple departments, programmes, campuses, and different categories of users."
      />


      {/* FAQ 8 */}

      <FAQItem
        question="Can JMEdusphere handle online payments?"
        answer="Yes. JMEdusphere is designed to support digital payment workflows for services such as academic fees, registrations, learning materials, and other institution-defined payments."
      />

    </div>

  </div>

</section>

        {/* ================= LOCATION / MAP ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-14 items-center">

      {/* ================= LOCATION INFORMATION ================= */}

      <div data-aos="fade-right">

        <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
          FIND US
        </span>

        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-gray-900">
          We're Here to Help
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-8">
          Whether you're looking for information about JMEdusphere,
          interested in an institutional partnership, or need assistance
          with our platform, our team is ready to hear from you.
        </p>


        {/* Location Details */}

        <div className="mt-10 space-y-6">

          {/* Address */}

          <div className="flex gap-5 items-start">

            <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
              📍
            </div>

            <div>

              <h3 className="text-lg font-bold text-gray-900">
                Office Address
              </h3>

              <p className="mt-1 text-gray-600 leading-7">
                Nigeria
              </p>

            </div>

          </div>


          {/* Email */}

          <div className="flex gap-5 items-start">

            <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
              ✉️
            </div>

            <div>

              <h3 className="text-lg font-bold text-gray-900">
                Email
              </h3>

              <p className="mt-1 text-gray-600">
                info@jmedusphere.com
              </p>

            </div>

          </div>


          {/* Support */}

          <div className="flex gap-5 items-start">

            <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
              🕐
            </div>

            <div>

              <h3 className="text-lg font-bold text-gray-900">
                Support Hours
              </h3>

              <p className="mt-1 text-gray-600">
                Monday – Friday
              </p>

              <p className="text-gray-600">
                8:00 AM – 5:00 PM
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* ================= MAP PLACEHOLDER ================= */}

      <div
        data-aos="fade-left"
        className="relative"
      >

        <div className="h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-100 flex items-center justify-center">

          <div className="text-center px-6">

            <div className="w-20 h-20 mx-auto rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-3xl">
              📍
            </div>

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
              JMEdusphere
            </h3>

            <p className="mt-3 text-gray-500">
              Our location map will appear here.
            </p>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

        {/* ================= FINAL CTA ================= */}

<section className="relative py-28 overflow-hidden bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900">

  {/* Decorative Background */}

  <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

  <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl"></div>

  <div
    className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white"
    data-aos="zoom-in"
  >

    <span className="uppercase tracking-[4px] text-purple-200 font-semibold">
      LET'S CONNECT
    </span>

    <h2 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight">
      Let's Build Something Better Together
    </h2>

    <p className="mt-8 text-xl text-purple-100 leading-9 max-w-3xl mx-auto">
      Have a question, an idea, or an institution ready to embrace
      digital education? Our team is ready to listen, assist, and
      help you get started with JMEdusphere.
    </p>

    <div className="mt-12 flex flex-wrap justify-center gap-5">

      <Link
        href="#contact-form"
        className="bg-white text-purple-700 hover:bg-gray-100 px-8 py-4 rounded-2xl font-bold transition duration-300 shadow-lg"
      >
        Contact Our Team
      </Link>

      <Link
        href="/student/register"
        className="border-2 border-white text-white hover:bg-white hover:text-purple-700 px-8 py-4 rounded-2xl font-bold transition duration-300"
      >
        Create an Account
      </Link>

    </div>

  </div>

</section>

      </main>

      <Footer />

      <BackToTop />
      <AIAssistant />
    </>
  );
}

function FAQItem({ question, answer }) {

  const [open, setOpen] = useState(false);

  return (

    <div
      className={`bg-white rounded-2xl border transition-all duration-300 ${
        open
          ? "border-purple-300 shadow-lg"
          : "border-gray-200 shadow-sm"
      }`}
    >

      {/* Question */}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-5 flex items-center justify-between gap-5 text-left cursor-pointer"
      >

        <span className="text-lg font-bold text-gray-900">
          {question}
        </span>

        <span
          className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xl font-semibold transition-all duration-300 ${
            open
              ? "bg-purple-700 text-white rotate-45"
              : "bg-purple-100 text-purple-700"
          }`}
        >
          +
        </span>

      </button>


      {/* Answer */}

      <div
        className={`grid transition-all duration-300 ${
          open
            ? "grid-rows-[1fr]"
            : "grid-rows-[0fr]"
        }`}
      >

        <div className="overflow-hidden">

          <p className="px-6 pb-6 text-gray-600 leading-8">
            {answer}
          </p>

        </div>

      </div>

    </div>

  );
}