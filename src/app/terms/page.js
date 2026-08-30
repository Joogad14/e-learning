import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
            JMEdusphere
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900">
            Terms & Conditions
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
              Welcome to JMEdusphere. These Terms & Conditions govern your
              access to and use of the JMEdusphere platform, including its
              website, student portal, lecturer portal, administrative
              services, learning resources, communication features, and
              related services.
            </p>

            <p className="mt-4 text-gray-600 leading-8">
              By creating an account or using JMEdusphere, you agree to be
              bound by these Terms & Conditions. If you do not agree with
              these terms, you should not use the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              2. Eligibility
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              JMEdusphere is intended for students, lecturers, educational
              institutions, administrators, parents, and other authorised
              users. You must provide accurate information when creating an
              account and must have the necessary authority to use any
              institutional account assigned to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              3. User Accounts
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Users are responsible for maintaining the confidentiality of
              their login credentials and for activities carried out through
              their accounts. You must notify JMEdusphere if you believe that
              your account has been accessed without authorization.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              4. Accurate Information
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              You agree to provide accurate, complete, and up-to-date
              information during registration and while using the platform.
              Providing false, misleading, or fraudulent information may
              result in suspension or termination of your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              5. Acceptable Use
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              You agree not to misuse JMEdusphere, interfere with its
              operation, attempt unauthorized access, distribute malicious
              software, impersonate another person, or use the platform for
              unlawful activities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              6. Educational Content
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Educational materials available through JMEdusphere may be
              provided by institutions, lecturers, administrators, or other
              authorised contributors. Users must respect applicable
              intellectual property rights and must not reproduce,
              redistribute, or commercially exploit protected materials
              without permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              7. Payments
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              Where payment services are available, users agree to provide
              accurate payment information and follow the applicable payment
              procedures. Institution-defined fees, learning materials,
              registrations, or other services may be subject to their own
              applicable conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              8. Platform Availability
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              We aim to keep JMEdusphere available and reliable, but we do
              not guarantee that the platform will always be uninterrupted,
              error-free, or available at all times. Maintenance,
              technical issues, network failures, or circumstances outside
              our control may temporarily affect availability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              9. Account Suspension or Termination
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              JMEdusphere or an authorised institution may suspend or
              terminate an account where there is a violation of these terms,
              suspected fraudulent activity, misuse of the platform, or
              other circumstances requiring protective action.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              10. Limitation of Liability
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              To the extent permitted by applicable law, JMEdusphere shall
              not be responsible for losses resulting from unauthorized
              access caused by a user's failure to protect their credentials,
              interruptions caused by third-party services, or circumstances
              beyond reasonable control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              11. Changes to These Terms
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              We may update these Terms & Conditions from time to time to
              reflect changes to the platform, services, or applicable
              requirements. Updated terms will be made available through
              JMEdusphere.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              12. Contact Us
            </h2>

            <p className="mt-4 text-gray-600 leading-8">
              If you have questions regarding these Terms & Conditions,
              please contact the JMEdusphere support team through the
              contact page.
            </p>
          </section>

          <div className="pt-6 border-t border-gray-200 flex flex-wrap gap-5">
            <Link
              href="/privacy"
              className="text-purple-700 font-semibold hover:text-purple-900"
            >
              Privacy Policy →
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