import React from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import Logo from "../assets/Logo.png"; // <-- your logo

export const Navbar: React.FC = () => {
    const [open, setOpen] = React.useState(false);

    return (
        <header className="w-full bg-white/90 backdrop-blur-lg shadow-md border-b border-gray-200 fixed top-0 left-0 z-50 transition-all">

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* LEFT — LOGO + TEXT */}
                    <div className="flex items-center gap-4">

                        {/* Logo */}
                        <img
                            src={Logo}
                            alt="CA Firm Logo"
                            className="h-12 w-auto object-contain"
                        />

                        {/* Title */}
                        <div className="leading-tight">
                            <Link
                                to="/"
                                className="block text-xl sm:text-2xl font-bold text-slate-900"
                            >
                                Bhalchandra Nerker & Associates
                            </Link>

                            <span className="text-sm text-gray-500 block">
                                Chartered Accountants
                            </span>
                        </div>

                    </div>

                    {/* NAV LINKS (Desktop) */}
                    <nav className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-slate-700">

                        <Link
                            to="/"
                            className="relative px-2 py-1 transition-all duration-200 hover:text-sky-700 hover:-translate-y-[2px]"
                        >
                            <span className="relative z-10">Home</span>
                            <span className="absolute inset-0 rounded-md bg-sky-100 opacity-0 hover:opacity-100 transition-opacity duration-200"></span>
                        </Link>

                        <Link
                            to="/services"
                            className="relative px-2 py-1 transition-all duration-200 hover:text-sky-700 hover:-translate-y-[2px]"
                        >
                            <span className="relative z-10">Services</span>
                            <span className="absolute inset-0 rounded-md bg-sky-100 opacity-0 hover:opacity-100 transition-opacity duration-200"></span>
                        </Link>

                        <Link
                            to="/about"
                            className="relative px-2 py-1 transition-all duration-200 hover:text-sky-700 hover:-translate-y-[2px]"
                        >
                            <span className="relative z-10">About</span>
                            <span className="absolute inset-0 rounded-md bg-sky-100 opacity-0 hover:opacity-100 transition-opacity duration-200"></span>
                        </Link>

                        <Link
                            to="/contact"
                            className="relative px-2 py-1 transition-all duration-200 hover:text-sky-700 hover:-translate-y-[2px]"
                        >
                            <span className="relative z-10">Contact</span>
                            <span className="absolute inset-0 rounded-md bg-sky-100 opacity-0 hover:opacity-100 transition-opacity duration-200"></span>
                        </Link>

                    </nav>

                    {/* BUTTON + MOBILE MENU ICON */}
                    <div className="flex items-center gap-4">
                        <Link
                            to="/contact"
                            className="hidden md:inline-block px-4 py-2 border border-slate-200 rounded-md text-sm"
                        >
                            Get in touch
                        </Link>

                        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
                            {open ? <Icons.X size={22} /> : <Icons.Menu size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-6 py-4 space-y-3">
                        <Link to="/" className="block">Home</Link>
                        <Link to="/services" className="block">Services</Link>
                        <Link to="/about" className="block">About</Link>
                        <Link to="/contact" className="block">Contact</Link>
                    </div>
                </div>
            )}
        </header>
    );
};
