function GovernorateCard({ selected }) {
    if (!selected) return null;

    return (
        <div
            className="
        w-full
        lg:w-[420px]
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-2xl
        lg:sticky
        lg:top-32
    "
        >

            <img
                src={selected.image}
                alt={selected.arabicName}
                className="w-full h-60 object-cover"
            />

            <div className="p-6">

                <h2 className="text-3xl font-bold text-red-700">
                    {selected.arabicName}
                </h2>

                <p className="text-gray-500 mb-5">
                    {selected.name}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">

                    <div className="bg-gray-100 rounded-xl p-3">
                        <p className="text-sm text-gray-500">Population</p>
                        <p className="font-bold">{selected.population}</p>
                    </div>

                    <div className="bg-gray-100 rounded-xl p-3">
                        <p className="text-sm text-gray-500">Area</p>
                        <p className="font-bold">{selected.area}</p>
                    </div>

                    <div className="bg-gray-100 rounded-xl p-3 col-span-2">
                        <p className="text-sm text-gray-500">Capital</p>
                        <p className="font-bold">{selected.capital}</p>
                    </div>

                </div>

                <h3 className="font-bold mb-2">🏛 Famous Landmarks</h3>

                <div className="flex flex-wrap gap-2 mb-6">
                    {selected.famousLandmarks.map((item) => (
                        <span
                            key={item}
                            className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm"
                        >
                            {item}
                        </span>
                    ))}
                </div>

                <h3 className="font-bold mb-2">🌍 Tourist Places</h3>

                <div className="flex flex-wrap gap-2 mb-6">
                    {selected.touristPlaces.map((item) => (
                        <span
                            key={item}
                            className="bg-gray-100 px-3 py-1 rounded-full text-sm"
                        >
                            {item}
                        </span>
                    ))}
                </div>

                <h3 className="font-bold mb-2">🎓 Universities</h3>

                <ul className="list-disc pl-5 mb-6">
                    {selected.universities.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>

                <h3 className="font-bold mb-2">📝 About</h3>

                <p className="text-gray-600 leading-7">
                    {selected.description}
                </p>

                <a
                    href={`https://www.google.com/maps?q=${selected.coordinates.lat},${selected.coordinates.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 block w-full rounded-xl bg-red-700 py-3 text-center text-white hover:bg-red-800 transition"
                >
                    📍 View on Google Maps
                </a>

            </div>

        </div>
    );
}

export default GovernorateCard;