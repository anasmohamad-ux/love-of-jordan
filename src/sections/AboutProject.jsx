import { MapPinned, Landmark, Lightbulb, HeartHandshake } from "lucide-react";

function AboutProject() {
    const features = [
        {
            icon: <MapPinned size={36} />,
            title: "Interactive Map",
            description:
                "Explore every governorate in Jordan by clicking on an interactive map and discover its information.",
        },
        {
            icon: <Landmark size={36} />,
            title: "Historical Landmarks",
            description:
                "Learn about Jordan's most famous historical and tourist attractions.",
        },
        {
            icon: <Lightbulb size={36} />,
            title: "Service Ideas",
            description:
                "Discover ideas that encourage community service and strengthen love for Jordan.",
        },
        {
            icon: <HeartHandshake size={36} />,
            title: "Cultural Awareness",
            description:
                "Promoting appreciation for Jordan's culture, heritage, and national identity.",
        },
    ];

    return (
        <section
            id="about-project"
            className="py-24 bg-gray-50"
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-16">

                    <span className="text-red-700 font-semibold uppercase tracking-widest">
                        About The Project
                    </span>

                    <h2 className="text-5xl font-bold mt-4 mb-6">
                        Discover Jordan Through Technology 🇯🇴
                    </h2>

                    <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-8">
                        Love of Jordan is an interactive website designed to introduce
                        visitors to Jordan's governorates, landmarks, culture, and history
                        while encouraging national belonging and community engagement.
                    </p>

                </div>

                {/* Features */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
                        >

                            <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center mb-6">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold mb-3">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600 leading-7">
                                {feature.description}
                            </p>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default AboutProject;