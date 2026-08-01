import petra from "../assets/about/petra.jpg";
import wadiRum from "../assets/about/wadi-rum.jpg";
import deadSea from "../assets/about/dead-sea.jpg";
import jerash from "../assets/about/jerash.jpg";

import {
    Users,
    Map,
    Mountain,
    Landmark,
} from "lucide-react";

function AboutJordan() {
    return (
        <section
            id="about-jordan"
            className="py-24 bg-white"
        >
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                {/* LEFT */}

                <div>

                    <span className="text-red-700 font-semibold uppercase tracking-widest">
                        About Jordan
                    </span>

                    <h2 className="text-5xl font-bold mt-4 mb-6">
                        A Country Full of History,
                        Nature & Hospitality 🇯🇴
                    </h2>

                    <p className="text-gray-600 leading-8 mb-10">
                        Jordan is one of the world's most remarkable
                        destinations, known for its ancient civilizations,
                        breathtaking deserts, welcoming people, and
                        unforgettable historical landmarks.
                    </p>

                    <div className="grid grid-cols-2 gap-6">

                        <div className="bg-gray-100 rounded-2xl p-6">

                            <Users
                                className="text-red-700 mb-3"
                                size={32}
                            />

                            <h3 className="font-bold text-3xl">
                                11M+
                            </h3>

                            <p className="text-gray-500">
                                Population
                            </p>

                        </div>

                        <div className="bg-gray-100 rounded-2xl p-6">

                            <Map
                                className="text-red-700 mb-3"
                                size={32}
                            />

                            <h3 className="font-bold text-3xl">
                                89,342
                            </h3>

                            <p className="text-gray-500">
                                km²
                            </p>

                        </div>

                        <div className="bg-gray-100 rounded-2xl p-6">

                            <Landmark
                                className="text-red-700 mb-3"
                                size={32}
                            />

                            <h3 className="font-bold text-3xl">
                                12
                            </h3>

                            <p className="text-gray-500">
                                Governorates
                            </p>

                        </div>

                        <div className="bg-gray-100 rounded-2xl p-6">

                            <Mountain
                                className="text-red-700 mb-3"
                                size={32}
                            />

                            <h3 className="font-bold text-3xl">
                                7+
                            </h3>

                            <p className="text-gray-500">
                                UNESCO Sites
                            </p>

                        </div>

                    </div>

                </div>

                {/* RIGHT */}

                <div className="grid grid-cols-2 gap-6">

                    <div className="relative overflow-hidden rounded-3xl shadow-xl group">

                        <img
                            src={petra}
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition"></div>

                        <h3 className="absolute bottom-5 left-5 text-white text-2xl font-bold">
                            Petra
                        </h3>

                    </div>
                    <div className="relative overflow-hidden rounded-3xl shadow-xl group">

                        <div className="relative overflow-hidden rounded-3xl shadow-xl group">

                            <img
                                src={jerash}
                                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition"></div>

                            <h3 className="absolute bottom-5 left-5 text-white text-2xl font-bold">
                                Jerash
                            </h3>

                        </div>

                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition"></div>

                        <h3 className="absolute bottom-5 left-5 text-white text-2xl font-bold">
                            Jerash
                        </h3>

                    </div>

                    <div className="relative overflow-hidden rounded-3xl shadow-xl group">

                        <img
                            src={deadSea}
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition"></div>

                        <h3 className="absolute bottom-5 left-5 text-white text-2xl font-bold">
                            Dead Sea
                        </h3>

                    </div>

                    <div className="relative overflow-hidden rounded-3xl shadow-xl group">

                        <img
                            src={wadiRum}
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition"></div>

                        <h3 className="absolute bottom-5 left-5 text-white text-2xl font-bold">
                            Wadi Rum
                        </h3>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default AboutJordan;