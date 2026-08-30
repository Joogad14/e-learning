import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
            JMEdusphere
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900">
            Privacy Policy
          </h1>

          <p className="mt-4 text-gray-500">
            Last updated: August 30, 2026
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 md:p-12 space-y-10">

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              1. Introduction
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              JMEdusphere respects your privacy and is committed to
              protecting the personal information you provide when using our
              platform. This Privacy Policy explains how information may be
              collected, used, stored, and protected.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              2. Information We Collect
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Depending on how you use JMEdusphere, we may collect
              information such as your name, email address, phone number,
              institution, department, programme, level, matriculation
              information, profile information, and other information
              necessary to provide our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              3. Account Information
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              When you create an account, information associated with your
              account may be stored to authenticate you, maintain your
              profile, provide access to appropriate services, and support
              communication between you and your institution.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              4. How We Use Your Information
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Information collected through JMEdusphere may be used to
              create and manage accounts, provide educational services,
              support academic activities, process applicable transactions,
              communicate with users, improve the platform, maintain
              security, and provide technical support.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              5. Educational Institutions
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Where JMEdusphere is used by an educational institution,
              certain information may be made available to authorised
              institutional administrators, lecturers, or other authorised
              personnel where necessary to provide academic or
              administrative services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              6. Authentication and Security
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              JMEdusphere may use third-party authentication and cloud
              infrastructure services to help securely manage user accounts
              and platform data. We take reasonable measures to protect
              information from unauthorized access, alteration, disclosure,
              or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              7. Communication
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              We may use your contact information to send account
              notifications, service-related messages, support responses,
              security information, and other communications necessary for
              operating JMEdusphere.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              8. Payments
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Where payment functionality is provided, payment processing
              may involve third-party payment providers. Payment
              information may be processed according to the privacy
              practices and terms of the applicable payment provider.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              9. Cookies and Technical Information
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              JMEdusphere may use cookies, local storage, logs, and other
              technical information where necessary for authentication,
              security, functionality, performance, and improving the user
              experience.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              10. Data Retention
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Information may be retained for as long as reasonably
              necessary to provide services, maintain accounts, comply with
              applicable obligations, resolve disputes, and maintain
              legitimate business records.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              11. Your Rights
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Depending on applicable law, you may have rights concerning
              your personal information, including requesting access to,
              correction of, or deletion of certain information. Requests
              may be submitted through the JMEdusphere support team.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              12. Children's Privacy
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              JMEdusphere is an educational platform. Where users are
              minors, use of the platform should occur with the appropriate
              authorization and oversight of their parent, guardian, or
              educational institution where required.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              13. Changes to This Privacy Policy
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              This Privacy Policy may be updated periodically to reflect
              changes in our services, technology, or applicable
              requirements. The updated version will be published on this
              page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              14. Contact Us
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              If you have questions, concerns, or requests regarding this
              Privacy Policy, please contact the JMEdusphere support team.
            </p>
          </section>

          <div className="pt-6 border-t border-gray-200 flex flex-wrap gap-5">
            <Link
              href="/terms"
              className="text-purple-700 font-semibold hover:text-purple-900"
            >
              Terms & Conditions →
            </Link>

            <Link
              href="/contact"
              className="text-purple-700 font-semibold hover:text-purple-900"
            >
              Contact Us →
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}