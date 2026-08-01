import { motion } from "framer-motion";
import heroImage from "../assets/images/bgi.jpg";

function Hero() {
    return (
        <section
            id="hero"
            className="relative h-screen flex items-center justify-center"
        >
            {/* Background */}
            <img
                src={heroImage}
                alt="Jordan"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="relative z-10 text-center text-white px-6 max-w-4xl">

                <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
                    Jordan
                </h1>

                <p className="text-xl md:text-2xl leading-relaxed mb-10">
                    Jordan is more than a place we live—it is our identity, our history, and our shared responsibility. Loving our homeland is reflected through preserving its beauty, respecting its heritage, serving our communities, and working together to build a brighter future for every generation.1
                    Discover Jordan's rich history, breathtaking landscapes,
                    vibrant culture, and beautiful governorates through an
                    interactive journey.
                </p>

                <div className="flex justify-center gap-5 flex-wrap">

                    <a
                        href="#about-project"
                        className="bg-red-700 hover:bg-red-800 px-8 py-4 rounded-xl font-semibold transition"
                    >
                        Explore Jordan
                    </a>

                    <a
                        href="#map"
                        className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-xl font-semibold transition"
                    >
                        Interactive Map
                    </a>

                </div>

            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white text-4xl">
                ↓
            </div>

        </section>
    );
}

export default Hero;