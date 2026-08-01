import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/images/logo.jpg";

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        ["الرئيسية", "#hero"],
        ["المشروع", "#about-project"],
        ["الوطن", "#about-jordan"],
        ["الخريطة", "#map"],
        ["المحافظات", "#governorates"],
        ["المعالم", "#landmarks"],
        ["خدمة الوطن", "#service"],
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
                    ? "bg-white shadow-lg py-4"
                    : "bg-transparent py-6"
                }`}
        >
            <nav
                dir="rtl"
                className="max-w-7xl mx-auto px-6 flex items-center justify-between"
            >
                {/* Desktop Links */}
                <ul className="hidden lg:flex items-center gap-8 font-semibold">
                    {links.map(([title, href]) => (
                        <li key={title}>
                            <a
                                href={href}
                                className={`transition duration-300 hover:text-red-600 ${scrolled
                                        ? "text-gray-700"
                                        : "text-white"
                                    }`}
                            >
                                {title}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <img
                        src={logo}
                        alt="Love of Jordan Logo"
                        className="h-12 w-auto rounded-full"
                    />

                    <div>
                        <h1
                            className={`font-black text-xl ${scrolled
                                    ? "text-red-700"
                                    : "text-white"
                                }`}
                        >
                            مشروع حب الوطن
                        </h1>

                        <p
                            className={`text-xs ${scrolled
                                    ? "text-gray-500"
                                    : "text-gray-200"
                                }`}
                        >
                            مركز خديجة بنت خويلد
                        </p>
                    </div>
                </div>

                {/* Mobile Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`lg:hidden transition ${scrolled
                            ? "text-black"
                            : "text-white"
                        }`}
                >
                    {menuOpen ? <X size={30} /> : <Menu size={30} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
            >
                <div className="bg-white shadow-lg border-t">

                    {links.map(([title, href]) => (
                        <a
                            key={title}
                            href={href}
                            onClick={() => setMenuOpen(false)}
                            className="block px-6 py-4 text-right text-gray-700 hover:bg-red-50 hover:text-red-700 transition border-b"
                        >
                            {title}
                        </a>
                    ))}

                </div>
            </div>
        </header>
    );
}

export default Navbar;