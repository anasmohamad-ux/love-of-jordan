import InteractiveMap from "../components/InteractiveMap";

function JordanMap() {
    return (
        <section
            id="map"
            className="min-h-screen flex flex-col items-center justify-center px-10"
        >
            <h2 className="text-5xl font-bold mb-16">
                خريطة الأردن التفاعلية
            </h2>

            <InteractiveMap />
        </section>
    );
}

export default JordanMap;