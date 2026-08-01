import { useEffect, useState } from "react";
import governorates from "../data/governorates";
import mapUrl from "../assets/maps/jo.svg";
import GovernorateCard from "./GovernorateCard";

function InteractiveMap() {
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        fetch(mapUrl)
            .then((res) => res.text())
            .then((svgText) => {
                const container = document.getElementById("map-container");

                container.innerHTML = svgText;

                // Make SVG responsive
                const svg = container.querySelector("svg");

                if (svg) {
                    svg.removeAttribute("width");
                    svg.removeAttribute("height");

                    svg.style.width = "100%";
                    svg.style.maxWidth = "700px";
                    svg.style.height = "auto";
                    svg.style.display = "block";
                }

                const paths = container.querySelectorAll("#features path");

                paths.forEach((path) => {
                    path.style.fill = "#E5E7EB";
                    path.style.cursor = "pointer";
                    path.style.transition = "all .3s ease";

                    path.addEventListener("mouseenter", () => {
                        if (path.dataset.active !== "true") {
                            path.style.fill = "#C1272D";
                        }
                    });

                    path.addEventListener("mouseleave", () => {
                        if (path.dataset.active !== "true") {
                            path.style.fill = "#E5E7EB";
                        }
                    });

                    path.addEventListener("click", () => {
                        paths.forEach((p) => {
                            p.dataset.active = "false";
                            p.style.fill = "#E5E7EB";
                        });

                        path.dataset.active = "true";
                        path.style.fill = "#8B1E24";

                        setSelected(governorates[path.id]);
                    });
                });
            });
    }, []);

    return (
        <div className="w-full px-4 md:px-6">
            <div
                className="
        mx-auto
        max-w-7xl
        flex
        flex-col
        lg:flex-row
        justify-center
        items-center
        lg:items-start
        gap-8
        lg:gap-10
      "
            >
                {/* Map */}
                <div
                    id="map-container"
                    className="
          w-full
          lg:w-[700px]
          flex-shrink-0
        "
                />

                {/* Card */}
                <div
                    className="
          w-full
          lg:w-[420px]
          flex-shrink-0
        "
                >
                    <GovernorateCard selected={selected} />
                </div>
            </div>
        </div>
    );
}

export default InteractiveMap;