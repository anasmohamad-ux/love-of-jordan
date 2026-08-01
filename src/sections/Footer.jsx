import {
    MapPinned,
    Landmark,
    HeartHandshake,
} from "lucide-react";

function Footer() {
    return (
        <footer className="bg-[#111827] text-white pt-20 pb-8">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Logo */}

                    <div>

                        <h2 className="text-3xl font-bold text-red-600 mb-4">
                            Love of Jordan 🇯🇴
                        </h2>

                        <p className="text-gray-400 leading-7">
                            Discover Jordan's governorates,
                            historical landmarks, culture,
                            and ideas that encourage serving
                            our beautiful country.
                        </p>

                    </div>

                    {/* Quick Links */}

                    <div>

                        <h3 className="text-xl font-semibold mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-gray-400">

                            <li>
                                <a href="#hero" className="hover:text-red-500 transition">
                                    Home
                                </a>
                            </li>

                            <li>
                                <a href="#about-project" className="hover:text-red-500 transition">
                                    About Project
                                </a>
                            </li>

                            <li>
                                <a href="#about-jordan" className="hover:text-red-500 transition">
                                    About Jordan
                                </a>
                            </li>

                            <li>
                                <a href="#map" className="hover:text-red-500 transition">
                                    Interactive Map
                                </a>
                            </li>

                        </ul>

                    </div>

                    {/* Explore */}

                    <div>

                        <h3 className="text-xl font-semibold mb-5">
                            Explore
                        </h3>

                        <ul className="space-y-4 text-gray-400">

                            <li className="flex items-center gap-3">
                                <Landmark size={18} />
                                Famous Landmarks
                            </li>

                            <li className="flex items-center gap-3">
                                <MapPinned size={18} />
                                Governorates
                            </li>

                            <li className="flex items-center gap-3">
                                <HeartHandshake size={18} />
                                Service Ideas
                            </li>

                        </ul>

                    </div>

                    {/* Developer */}

                    <div>

                        <h3 className="text-xl font-semibold mb-5">

                        </h3>

                        <p className="text-gray-400 mb-6">


                        </p>



                    </div>

                </div>

                {/* Divider */}

                <div className="border-t border-gray-700 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-gray-400 text-center">
                        © 2026 Love of Jordan. All Rights Reserved.
                    </p>

                    <p className="text-gray-400 text-center">
                        Made with ❤️ for Jordan
                    </p>

                </div>

            </div>

        </footer>
    );
}

export default Footer;