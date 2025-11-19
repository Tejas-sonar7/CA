import { Link } from "react-router-dom";

export default function Hero() {
    return (
        <section className="bg-gradient-to-b from-white to-slate-50 pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                {/* LEFT CONTENT */}
                <div className="animate-fadeInUp">
                    <p className="text-sm font-medium text-sky-700 tracking-wide">
                        Trusted Chartered Accountants
                    </p>

                    <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
                        Professional Tax, Audit &  
                        <span className="text-sky-700"> Advisory Services</span>
                    </h1>

                    <p className="mt-6 text-slate-600 text-lg leading-relaxed max-w-xl">
                        Shivoni & Co. provides reliable, confidential and timely accounting,
                        taxation and compliance services to startups, SMEs and corporations
                        across India with industry-leading accuracy.
                    </p>

                    {/* BUTTONS */}
                    <div className="mt-8 flex gap-4">
                        <Link
                            to="/contact"
                            className="inline-block px-7 py-3 bg-sky-700 text-white rounded-lg shadow-md hover:bg-sky-800 hover:-translate-y-1 transition-all duration-300"
                        >
                            Book Consultation
                        </Link>

                        <Link
                            to="/services"
                            className="inline-block px-7 py-3 border-2 border-sky-600 text-sky-700 rounded-lg font-medium hover:bg-sky-50 hover:-translate-y-1 transition-all duration-300"
                        >
                            Our Services
                        </Link>
                    </div>

                    {/* SMALL INFO */}
                    <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
                        <div className="h-12 w-12 rounded-full bg-white shadow flex items-center justify-center border border-gray-200 text-xl">
                            👔
                        </div>
                        <div>
                            <div className="text-xs uppercase tracking-wide">Serving Clients Across</div>
                            <div className="text-slate-800 font-semibold text-base">
                                Pan-India — Since 2013
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT — CARD */}
                <div className="flex justify-center lg:justify-end">
                    <div className="w-full max-w-md bg-white border border-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fadeInUp delay-200">
                        
                        {/* SVG Placeholder */}
                        <div className="w-full h-48 bg-slate-50 rounded-xl border border-gray-100 flex items-center justify-center">
                            <span className="text-slate-400">Service Preview</span>
                        </div>

                        <div className="mt-5">
                            <div className="text-sm text-slate-500">Featured Service</div>
                            <h3 className="mt-1 font-semibold text-lg text-slate-900">
                                GST & Income Tax Compliance
                            </h3>
                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                End-to-end filing, advisory and representation with complete
                                confidentiality and expert handling.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
