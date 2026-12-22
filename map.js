
// ==========================================
// INITIALISE LEAFLET MAP
// ==========================================

const earthquakeMap = L.map("map").setView([20, 0], 2);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors"
    }
).addTo(earthquakeMap);


// ==========================================
// LOAD EARTHQUAKE GEOJSON DATA
// ==========================================

fetch("data/earthquakes.geojson")

    .then(response => {

        if (!response.ok) {
            throw new Error("Could not load earthquakes.geojson");
        }

        return response.json();

    })

    .then(data => {

        const features = Array.isArray(data.features)
            ? data.features
            : [];


        // ==========================================
        // EARTHQUAKE MAGNITUDE DISTRIBUTION
        // ==========================================

        const magnitudes = features

            .map(feature =>
                Number(feature.properties?.magnitude)
            )

            .filter(value => Number.isFinite(value));


        const magnitudeRanges = {
            "2.5 - 2.9": 0,
            "3.0 - 3.9": 0,
            "4.0 - 4.9": 0,
            "5.0+": 0
        };


        magnitudes.forEach(magnitude => {

            if (magnitude >= 2.5 && magnitude < 3.0) {
                magnitudeRanges["2.5 - 2.9"]++;

            } else if (magnitude >= 3.0 && magnitude < 4.0) {
                magnitudeRanges["3.0 - 3.9"]++;

            } else if (magnitude >= 4.0 && magnitude < 5.0) {
                magnitudeRanges["4.0 - 4.9"]++;

            } else if (magnitude >= 5.0) {
                magnitudeRanges["5.0+"]++;
            }

        });


        const magnitudeCanvas =
            document.getElementById("magnitude-chart");


        if (magnitudeCanvas && typeof Chart !== "undefined") {

            new Chart(magnitudeCanvas, {

                type: "bar",

                data: {

                    labels: Object.keys(magnitudeRanges),

                    datasets: [{

                        label: "Number of Earthquakes",

                        data: Object.values(magnitudeRanges),

                        backgroundColor: [
                            "#35c9a5",
                            "#4389d6",
                            "#ff9f43",
                            "#ff4545"
                        ],

                        borderRadius: 6

                    }]

                },

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {

                        legend: {
                            display: false
                        },

                        title: {
                            display: true,
                            text: "Earthquake Frequency by Magnitude"
                        }

                    },

                    scales: {

                        y: {

                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            },

                            title: {
                                display: true,
                                text: "Number of Earthquakes"
                            }

                        },

                        x: {

                            title: {
                                display: true,
                                text: "Magnitude Range"
                            }

                        }

                    }

                }

            });

        }


        // ==========================================
        // EARTHQUAKE DEPTH DISTRIBUTION
        // ==========================================

        const depths = features

            .map(feature =>
                Number(feature.properties?.depth)
            )

            .filter(depth =>
                Number.isFinite(depth) && depth >= 0
            );


        const depthRanges = {

            "0 - 69 km": 0,
            "70 - 149 km": 0,
            "150 - 299 km": 0,
            "300 - 499 km": 0,
            "500+ km": 0

        };


        depths.forEach(depth => {

            if (depth < 70) {
                depthRanges["0 - 69 km"]++;

            } else if (depth < 150) {
                depthRanges["70 - 149 km"]++;

            } else if (depth < 300) {
                depthRanges["150 - 299 km"]++;

            } else if (depth < 500) {
                depthRanges["300 - 499 km"]++;

            } else {
                depthRanges["500+ km"]++;
            }

        });


        const depthCanvas =
            document.getElementById("depth-chart");


        if (depthCanvas && typeof Chart !== "undefined") {

            new Chart(depthCanvas, {

                type: "bar",

                data: {

                    labels: Object.keys(depthRanges),

                    datasets: [{

                        label: "Number of Earthquakes",

                        data: Object.values(depthRanges),

                        backgroundColor: [
                            "#35c9a5",
                            "#4389d6",
                            "#ff9f43",
                            "#e76f51",
                            "#8e44ad"
                        ],

                        borderRadius: 6

                    }]

                },

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {

                        legend: {
                            display: false
                        },

                        title: {
                            display: true,
                            text: "Earthquake Frequency by Depth"
                        }

                    },

                    scales: {

                        y: {

                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            },

                            title: {
                                display: true,
                                text: "Number of Earthquakes"
                            }

                        },

                        x: {

                            title: {
                                display: true,
                                text: "Depth (km)"
                            }

                        }

                    }

                }

            });

        }


        // ==========================================
        // REGIONAL EARTHQUAKE DISTRIBUTION
        // ==========================================

        // Count earthquakes by region

        const regionCounts = {};


        features.forEach(feature => {

            const region =
                feature.properties?.region || "Unknown";

            regionCounts[region] =
                (regionCounts[region] || 0) + 1;

        });


        // Sort regions by earthquake frequency

        const sortedRegions = Object.entries(regionCounts)

            .sort((a, b) => b[1] - a[1])

            .slice(0, 10);


        // Prepare chart labels and values

        const regionLabels =
            sortedRegions.map(item => item[0]);

        const regionValues =
            sortedRegions.map(item => item[1]);


        // Get chart canvas

        const regionalCanvas =
            document.getElementById("regional-chart");


        if (regionalCanvas && typeof Chart !== "undefined") {

            new Chart(regionalCanvas, {

                type: "bar",

                data: {

                    labels: regionLabels,

                    datasets: [{

                        label: "Number of Earthquakes",

                        data: regionValues,

                        backgroundColor: "#4389d6",

                        borderRadius: 6

                    }]

                },

                options: {

                    indexAxis: "y",

                    responsive: true,

                    maintainAspectRatio: false,

                    plugins: {

                        legend: {
                            display: false
                        },

                        title: {
                            display: true,
                            text: "Top 10 Regions by Earthquake Frequency"
                        }

                    },

                    scales: {

                        x: {

                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            },

                            title: {
                                display: true,
                                text: "Number of Earthquakes"
                            }

                        },

                        y: {

                            title: {
                                display: true,
                                text: "Region"
                            }

                        }

                    }

                }

            });

        }


        // ==========================================
        // EARTHQUAKE MAGNITUDE VS DEPTH ANALYSIS
        // ==========================================

        const magnitudeDepthData = features

            .map(feature => ({

                x: Number(feature.properties?.depth),

                y: Number(feature.properties?.magnitude),

                place: feature.properties?.place

            }))

            .filter(point =>

                Number.isFinite(point.x) &&
                Number.isFinite(point.y) &&
                point.x >= 0

            );


        const magnitudeDepthCanvas =
            document.getElementById("magnitude-depth-chart");


        if (magnitudeDepthCanvas && typeof Chart !== "undefined") {

            new Chart(magnitudeDepthCanvas, {

                type: "scatter",

                data: {

                    datasets: [{

                        label: "Earthquake Events",

                        data: magnitudeDepthData,

                        backgroundColor: "#4389d6",

                        pointRadius: 5,

                        pointHoverRadius: 8

                    }]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    plugins: {

                        legend: {
                            display: true
                        },

                        title: {
                            display: true,
                            text: "Relationship Between Earthquake Depth and Magnitude"
                        },

                        tooltip: {

                            callbacks: {

                                label: function(context) {

                                    const point = context.raw;

                                    return [
                                        `Depth: ${point.x} km`,
                                        `Magnitude: ${point.y}`,
                                        `Location: ${point.place || "Unknown"}`
                                    ];

                                }

                            }

                        }

                    },

                    scales: {

                        x: {

                            title: {
                                display: true,
                                text: "Earthquake Depth (km)"
                            }

                        },

                        y: {

                            title: {
                                display: true,
                                text: "Earthquake Magnitude"
                            }

                        }

                    }

                }

            });

        }


        // ==========================================
        // DISPLAY EARTHQUAKES ON LEAFLET MAP
        // ==========================================

        let earthquakeLayer;


        function displayEarthquakes(minMagnitude, depthCategory = "all") {

            // Remove previous earthquake layer

            if (earthquakeLayer) {
                earthquakeMap.removeLayer(earthquakeLayer);
            }


            // ==========================================
            // FILTER EARTHQUAKES
            // ==========================================

            const filtered = features.filter(feature => {

                const magnitude =
                    Number(feature.properties?.magnitude);

                const depth =
                    Number(feature.properties?.depth);


                const matchesMagnitude =
                    Number.isFinite(magnitude) &&
                    magnitude >= minMagnitude;


                let matchesDepth = true;


                if (depthCategory === "shallow") {

                    matchesDepth =
                        Number.isFinite(depth) &&
                        depth >= 0 &&
                        depth < 70;

                } else if (depthCategory === "intermediate") {

                    matchesDepth =
                        Number.isFinite(depth) &&
                        depth >= 70 &&
                        depth < 300;

                } else if (depthCategory === "deep") {

                    matchesDepth =
                        Number.isFinite(depth) &&
                        depth >= 300;

                }


                return matchesMagnitude && matchesDepth;

            });


            // ==========================================
            // DISPLAY FILTERED EARTHQUAKES ON MAP
            // ==========================================

            earthquakeLayer = L.geoJSON({

                type: "FeatureCollection",

                features: filtered

            }, {

                pointToLayer: function(feature, latlng) {

                    const magnitude =
                        Number(feature.properties.magnitude);


                    const color = magnitude >= 5
                        ? "#ff4545"
                        : magnitude >= 4
                            ? "#ff9f43"
                            : "#35c9a5";


                    return L.circleMarker(latlng, {

                        radius: Math.max(5, magnitude * 2),

                        fillColor: color,

                        color: "#ffffff",

                        weight: 1,

                        fillOpacity: 0.85

                    });

                },


                onEachFeature: function(feature, layer) {

                    const p = feature.properties;


                    layer.bindPopup(`

                        <strong>${p.place || "Unknown location"}</strong><br>

                        Magnitude: ${p.magnitude ?? "N/A"}<br>

                        Depth: ${p.depth ?? "N/A"} km<br>

                        Time: ${p.time || "N/A"}

                    `);

                }

            }).addTo(earthquakeMap);


            // ==========================================
            // UPDATE VISIBLE EARTHQUAKE COUNT
            // ==========================================

            const visibleCount =
                document.getElementById("visible-count");


            if (visibleCount) {

                visibleCount.textContent =
                    `Showing ${filtered.length} of ${features.length} earthquakes`;

            }


            // ==========================================
            // UPDATE EARTHQUAKE TABLE
            // ==========================================

            const table =
                document.getElementById("earthquake-table");


            if (table) {

                table.innerHTML = "";


                const sorted = [...filtered].sort((a, b) =>

                    Number(b.properties.magnitude) -
                    Number(a.properties.magnitude)

                );


                sorted.forEach(feature => {

                    const p = feature.properties;

                    const row = document.createElement("tr");


                    [

                        p.magnitude,

                        p.place,

                        p.depth,

                        p.time
                            ? new Date(p.time).toLocaleString()
                            : "N/A"

                    ].forEach(value => {

                        const cell = document.createElement("td");

                        cell.textContent = value ?? "N/A";

                        row.appendChild(cell);

                    });


                    table.appendChild(row);

                });

            }

        }


        // ==========================================
        // INITIAL EARTHQUAKE DISPLAY
        // ==========================================

        displayEarthquakes(0);


        // ==========================================
        // MAGNITUDE AND DEPTH FILTER INTERACTIONS
        // ==========================================

        const magnitudeFilter =
            document.getElementById("magnitude-filter");


        const depthFilter =
            document.getElementById("depth-filter");


        function applyFilters() {

            const minMagnitude = magnitudeFilter
                ? Number(magnitudeFilter.value)
                : 0;


            const depthCategory = depthFilter
                ? depthFilter.value
                : "all";


            displayEarthquakes(minMagnitude, depthCategory);

        }


        if (magnitudeFilter) {

            magnitudeFilter.addEventListener(
                "change",
                applyFilters
            );

        }


        if (depthFilter) {

            depthFilter.addEventListener(
                "change",
                applyFilters
            );

        }


    })

    .catch(error => {

        console.error("Earthquake data loading error:", error);

    });


// ==========================================
// LOAD DAILY EARTHQUAKE SUMMARY
// ==========================================

fetch("data/summary.json")

    .then(response => {

        if (!response.ok) {
            throw new Error("Could not load summary.json");
        }

        return response.json();

    })

    .then(summary => {

        // Total earthquakes

        const totalElement =
            document.getElementById("total");

        if (totalElement) {
            totalElement.textContent =
                summary.total_earthquakes ?? 0;
        }


        // Average magnitude

        const averageElement =
            document.getElementById("average");

        if (averageElement) {
            averageElement.textContent =
                summary.average_magnitude ?? "N/A";
        }


        // Most active region

        const regionElement =
            document.getElementById("region");

        if (regionElement) {
            regionElement.textContent =
                summary.most_active_region ?? "N/A";
        }


        // Largest earthquake magnitude

        const largestElement =
            document.getElementById("largest");

        if (largestElement) {

            largestElement.textContent =
                summary.largest_event
                    ? summary.largest_event.magnitude
                    : "N/A";

        }


        // Report date

        const reportDate =
            document.getElementById("report-date");

        if (reportDate) {

            reportDate.textContent =
                "Report date: " + (summary.date ?? "N/A");

        }


        // ==========================================
        // LARGEST EARTHQUAKE DETAILS
        // ==========================================

        const details =
            document.getElementById("largest-details");


        if (details) {

            if (summary.largest_event) {

                const event = summary.largest_event;

                details.textContent =
                    `Magnitude ${event.magnitude} | ` +
                    `${event.place} | ` +
                    `Depth: ${event.depth} km`;

            } else {

                details.textContent =
                    "No earthquakes recorded.";

            }

        }

    })

    .catch(error => {

        console.error("Summary loading error:", error);

    });


// ==========================================
// LOAD HISTORICAL EARTHQUAKE TRENDS
// ==========================================

fetch("data/history.json")

    .then(response => {

        if (!response.ok) {
            throw new Error("Could not load history.json");
        }

        return response.json();

    })

    .then(history => {

        // ==========================================
        // CHECK HISTORICAL RECORDS
        // ==========================================

        if (!Array.isArray(history) || history.length === 0) {

            console.warn(
                "No historical earthquake records available."
            );

            return;

        }


        // ==========================================
        // SORT RECORDS BY DATE
        // ==========================================

        history.sort((a, b) =>

            new Date(a.date) - new Date(b.date)

        );


        // ==========================================
        // EXTRACT CHART DATA
        // ==========================================

        const dates = history.map(record => record.date);


        const earthquakeCounts = history.map(
            record => record.total_earthquakes
        );


        const averageMagnitudes = history.map(
            record => record.average_magnitude
        );


        // ==========================================
        // GET CHART ELEMENT
        // ==========================================

        const trendCanvas =
            document.getElementById("daily-trend-chart");


        if (trendCanvas && typeof Chart !== "undefined") {

            new Chart(trendCanvas, {

                type: "line",

                data: {

                    labels: dates,

                    datasets: [

                        {

                            label: "Number of Earthquakes",

                            data: earthquakeCounts,

                            borderColor: "#4389d6",

                            backgroundColor: "rgba(67, 137, 214, 0.15)",

                            borderWidth: 3,

                            tension: 0.3,

                            fill: true,

                            yAxisID: "y"

                        },

                        {

                            label: "Average Magnitude",

                            data: averageMagnitudes,

                            borderColor: "#ff9f43",

                            backgroundColor: "#ff9f43",

                            borderWidth: 3,

                            tension: 0.3,

                            yAxisID: "y1"

                        }

                    ]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    interaction: {

                        mode: "index",

                        intersect: false

                    },

                    plugins: {

                        legend: {

                            display: true,

                            position: "top"

                        },

                        title: {

                            display: true,

                            text: "Daily Global Earthquake Activity"

                        }

                    },

                    scales: {

                        x: {

                            title: {

                                display: true,

                                text: "Date"

                            }

                        },

                        y: {

                            type: "linear",

                            position: "left",

                            beginAtZero: true,

                            title: {

                                display: true,

                                text: "Number of Earthquakes"

                            }

                        },

                        y1: {

                            type: "linear",

                            position: "right",

                            beginAtZero: false,

                            title: {

                                display: true,

                                text: "Average Magnitude"

                            },

                            grid: {

                                drawOnChartArea: false

                            }

                        }

                    }

                }

            });

        }

    })

    .catch(error => {

        console.error(
            "Historical trends loading error:",
            error
        );

    });
