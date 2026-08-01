import {
    Trees,
    Recycle,
    HeartHandshake,
    School,
    Trash2,
    Users,
} from "lucide-react";

const services = [
    {
        icon: <Trees size={40} />,
        title: "Plant Trees",
        description:
            "Participate in campaigns that increase green spaces across Jordan.",
    },
    {
        icon: <Recycle size={40} />,
        title: "Recycle Waste",
        description:
            "Reduce pollution by recycling paper, plastic, and glass.",
    },
    {
        icon: <Trash2 size={40} />,
        title: "Clean Public Places",
        description:
            "Volunteer to clean parks, streets, and tourist attractions.",
    },
    {
        icon: <School size={40} />,
        title: "Support Education",
        description:
            "Help schools through volunteering, donations, and educational initiatives.",
    },
    {
        icon: <HeartHandshake size={40} />,
        title: "Volunteer",
        description:
            "Join local organizations and support community activities.",
    },
    {
        icon: <Users size={40} />,
        title: "Help Communities",
        description:
            "Support families in need and strengthen social solidarity.",
    },
];

function ServiceIdeas() {
    return (
        <section
            id="service"
            className="py-24 bg-white"
        >
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">

                    <span className="text-red-700 font-semibold uppercase">
                        Community
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold mt-4">
                        Ideas to Serve Jordan
                    </h2>

                    <p className="text-gray-600 mt-6 max-w-3xl mx-auto">
                        Every citizen can contribute to building a better future through
                        simple yet meaningful actions.
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {services.map((service) => (

                        <div
                            key={service.title}
                            className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
                        >

                            <div className="text-red-700 mb-6">
                                {service.icon}
                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                {service.title}
                            </h3>

                            <p className="text-gray-600 leading-7">
                                {service.description}
                            </p>

                        </div>

                    ))}

                </div>

            </div>
        </section>
    );
}

export default ServiceIdeas;