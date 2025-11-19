export default function AboutSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            About Our Firm
          </h2>

          <p className="mt-4 text-slate-600 text-lg leading-relaxed">
            We are a trusted Chartered Accountancy Firm offering tax, audit,
            advisory, corporate compliance, company registration and complete
            financial solutions for businesses across India. With over 13 years
            of experience, we deliver accuracy, transparency and confidentiality.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <div className="p-8 bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="h-12 w-12 bg-sky-100 text-sky-700 flex items-center justify-center rounded-xl text-2xl font-bold">
              13+
            </div>

            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              Years of Experience
            </h3>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">
              Helping businesses stay compliant, structured and financially strong.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="p-8 bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="h-12 w-12 bg-sky-100 text-sky-700 flex items-center justify-center rounded-xl text-2xl">
              🌍
            </div>

            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              Pan-India Clientele
            </h3>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">
              Trusted by startups, SMEs and established enterprises across India.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="p-8 bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="h-12 w-12 bg-sky-100 text-sky-700 flex items-center justify-center rounded-xl text-xl">
              📑
            </div>

            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              End-to-End Services
            </h3>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">
              From company registration to taxation, audits and corporate advisory.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
