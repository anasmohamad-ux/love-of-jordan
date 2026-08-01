import petra from "../assets/landmarks/petra.jpg";
import wadiRum from "../assets/landmarks/wadi-rum.jpg";
import deadSea from "../assets/landmarks/dead-sea.jpg";
import jerash from "../assets/landmarks/jerash.jpg";
import ajloun from "../assets/landmarks/ajloun-castle.jpg";
import karak from "../assets/landmarks/karak-castle.jpg";

const landmarks = [
    {
        title: "Petra",
        location: "Ma'an",
        image: petra,
        description:
            "One of the Seven Wonders of the World and Jordan's most famous archaeological site.",
    },
    {
        title: "Wadi Rum",
        location: "Ma'an",
        image: wadiRum,
        description:
            "Known as the Valley of the Moon, famous for its breathtaking desert landscapes.",
    },
    {
        title: "Dead Sea",
        location: "Balqa",
        image: deadSea,
        description:
            "The lowest point on Earth and one of Jordan's top tourist destinations.",
    },
    {
        title: "Jerash",
        location: "Jerash",
        image: jerash,
        description:
            "One of the world's best-preserved Roman cities.",
    },
    {
        title: "Ajloun Castle",
        location: "Ajloun",
        image: ajloun,
        description:
            "A magnificent Islamic castle built by Saladin's forces.",
    },
    {
        title: "Karak Castle",
        location: "Karak",
        image: karak,
        description:
            "One of the largest Crusader castles in the Middle East.",
    },
];

function Landmarks() {
    return (
        <section
            id="landmarks"
            className="py-24 bg-gray-50"
        >
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">

                    <span className="text-red-700 font-semibold uppercase">
                        Explore Jordan
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold mt-4">
                        Famous Landmarks
                    </h2>

                    <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
                        Jordan is home to some of the world's most iconic historical and
                        natural destinations.
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {landmarks.map((place) => (

                        <div
                            key={place.title}
                            className="overflow-hidden rounded-3xl shadow-xl bg-white group hover:-translate-y-2 transition duration-300"
                        >

                            <div className="overflow-hidden">

                                <img
                                    src={place.image}
                                    alt={place.title}
                                    className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                                />

                            </div>

                            <div className="p-6">

                                <span className="text-red-700 font-semibold">
                                    {place.location}
                                </span>

                                <h3 className="text-2xl font-bold mt-2">
                                    {place.title}
                                </h3>

                                <p className="mt-4 text-gray-600 leading-7">
                                    {place.description}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </section>
    );
}

export default Landmarks;