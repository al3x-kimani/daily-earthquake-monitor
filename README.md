# Daily Earthquake Monitor

An interactive earthquake monitoring dashboard powered by Python, the USGS Earthquake API, and Leaflet. The project automatically retrieves earthquake data, processes it into geospatial formats, and presents daily earthquake activity through interactive maps, charts, and statistics.

## Live Demo

[View the Daily Earthquake Monitor](https://al3x-kimani.github.io/daily-earthquake-monitor/)

## Project Overview

The Daily Earthquake Monitor is a geospatial data pipeline designed to retrieve, process, and visualize recent earthquake events from around the world.

It combines Python-based data processing with web mapping and data visualization to make earthquake information easier to explore and understand.

## Key Features

- **Interactive earthquake map:** Displays earthquake locations using Leaflet.
- **Magnitude analysis:** Explores earthquake frequency across magnitude ranges.
- **Depth analysis:** Examines earthquake distribution by depth.
- **Regional analysis:** Summarizes earthquake activity by geographical region.
- **Interactive filters:** Filter earthquake events by magnitude and depth.
- **Earthquake table:** Displays individual earthquake records.
- **Historical trends:** Visualizes changes in earthquake activity over time.
- **Automated updates:** Uses GitHub Actions to run the data pipeline daily.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Data retrieval and processing |
| USGS Earthquake API | Earthquake data source |
| Pandas | Data processing and analysis |
| GeoJSON | Geospatial data representation |
| Leaflet.js | Interactive mapping |
| Chart.js | Data visualization |
| HTML, CSS and JavaScript | Dashboard development |
| GitHub Actions | Automated pipeline execution |
| GitHub Pages | Project hosting |

## Data Source

Earthquake records are retrieved from the [USGS Earthquake API](https://earthquake.usgs.gov/fdsnws/event/1/).

The pipeline retrieves earthquake events and processes the information into files used by the web dashboard.

## Project Structure

```text
daily-earthquake-monitor/
│
├── .github/
│   └── workflows/
│       └── update-earthquakes.yml
│
├── data/
│   ├── earthquakes.geojson
│   ├── earthquakes.json
│   ├── summary.json
│   └── history.json
│
├── earthquakes.py
├── index.html
├── map.js
├── styles.css
├── requirements.txt
└── README.md
```

## Automated Data Pipeline

GitHub Actions runs the Python pipeline automatically every day.

The workflow:

1. Checks out the repository.
2. Sets up the Python environment.
3. Installs the required dependencies.
4. Executes the earthquake data processing script.
5. Commits updated data files to the repository when changes are detected.

The scheduled workflow is configured for 03:00 UTC (06:00 East Africa Time).

## Running Locally

Clone the repository:

```bash
git clone https://github.com/al3x-kimani/daily-earthquake-monitor.git
```

Navigate into the project directory:

```bash
cd daily-earthquake-monitor
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the data pipeline:

```bash
python earthquakes.py
```

Start a local web server:

```bash
python -m http.server 8000
```

Open the dashboard:

```text
http://localhost:8000
```

## Project Goals

- Apply GIS and geospatial data processing techniques to real-world datasets.
- Explore earthquake patterns through spatial and statistical analysis.
- Develop an automated geospatial data pipeline.
- Integrate Python data processing with interactive web mapping.

## Author

**Alex Kimani Kang'ethe**

Geography graduate interested in GIS, remote sensing, geospatial data science, and Python-based geospatial applications.

[GitHub](https://github.com/al3x-kimani) | [Portfolio](https://al3x-kimani.github.io/)
