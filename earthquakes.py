
import requests
import pandas as pd
from datetime import datetime, timedelta, timezone
import json
import os


# ==========================================
# 1. DATE CONFIGURATION
# ==========================================

today = datetime.now(timezone.utc).date()
yesterday = today - timedelta(days=1)

report_date = str(yesterday)

print("Processing earthquakes for:", report_date)


# ==========================================
# 2. USGS API REQUEST
# ==========================================

API_URL = "https://earthquake.usgs.gov/fdsnws/event/1/query"

params = {
    "format": "geojson",
    "starttime": yesterday.isoformat(),
    "endtime": today.isoformat(),
    "minmagnitude": 2.5,
    "orderby": "time"
}

response = requests.get(
    API_URL,
    params=params,
    timeout=60
)

response.raise_for_status()

data = response.json()
earthquakes = data["features"]

print("Retrieved earthquakes:", len(earthquakes))


# ==========================================
# 3. CONVERT TO DATAFRAME
# ==========================================

records = []

for event in earthquakes:

    properties = event["properties"]
    geometry = event["geometry"]

    longitude, latitude, depth = geometry["coordinates"]

    records.append({
        "id": event["id"],
        "magnitude": properties["mag"],
        "place": properties["place"],
        "time": datetime.fromtimestamp(
            properties["time"] / 1000,
            tz=timezone.utc
        ).isoformat(),
        "longitude": longitude,
        "latitude": latitude,
        "depth": depth,
        "url": properties["url"]
    })

df = pd.DataFrame(records)


# ==========================================
# 4. EARTHQUAKE STATISTICS
# ==========================================

if not df.empty:

    total_earthquakes = len(df)

    largest_event = df.loc[
        df["magnitude"].idxmax()
    ]

    # Extract approximate region
    df["region"] = df["place"].apply(
        lambda x: x.split(", ")[-1]
        if isinstance(x, str)
        else "Unknown"
    )

    region_counts = df["region"].value_counts()

    most_active_region = region_counts.index[0]

    regional_event_count = int(
        region_counts.iloc[0]
    )

    average_magnitude = round(
        df["magnitude"].mean(), 2
    )

else:

    total_earthquakes = 0
    largest_event = None
    most_active_region = "No recorded events"
    regional_event_count = 0
    average_magnitude = 0


# ==========================================
# 5. PRINT DAILY SUMMARY
# ==========================================

print("\n===== DAILY EARTHQUAKE REPORT =====")

print("Date:", report_date)
print("Total earthquakes:", total_earthquakes)
print("Average magnitude:", average_magnitude)
print("Most active region:", most_active_region)
print("Events in that region:", regional_event_count)

if largest_event is not None:

    print("\nLargest earthquake:")

    print("Magnitude:", largest_event["magnitude"])
    print("Location:", largest_event["place"])
    print("Depth:", largest_event["depth"], "km")


# ==========================================
# 6. GENERATE GEOJSON
# ==========================================

features = []

for _, row in df.iterrows():

    feature = {
        "type": "Feature",

        "geometry": {
            "type": "Point",

            "coordinates": [
                float(row["longitude"]),
                float(row["latitude"]),
                float(row["depth"])
            ]
        },

        "properties": {
            "id": row["id"],
            "magnitude": float(row["magnitude"]),
            "place": row["place"],
            "time": row["time"],
            "depth": float(row["depth"]),
            "url": row["url"],
            "region": row["region"]
        }
    }

    features.append(feature)


geojson = {
    "type": "FeatureCollection",
    "features": features
}


# ==========================================
# 7. GENERATE DAILY SUMMARY JSON
# ==========================================

summary = {
    "date": report_date,
    "total_earthquakes": total_earthquakes,
    "average_magnitude": average_magnitude,
    "most_active_region": most_active_region,
    "regional_event_count": regional_event_count,
    "largest_event": None
}

if largest_event is not None:

    summary["largest_event"] = {
        "magnitude": float(largest_event["magnitude"]),
        "place": largest_event["place"],
        "depth": float(largest_event["depth"]),
        "time": largest_event["time"]
    }


# ==========================================
# 8. SAVE OUTPUT FILES
# ==========================================

os.makedirs("data", exist_ok=True)


# ------------------------------------------
# SAVE GEOJSON
# ------------------------------------------

with open(
    "data/earthquakes.geojson",
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        geojson,
        file,
        indent=4
    )


# ------------------------------------------
# SAVE DAILY SUMMARY
# ------------------------------------------

with open(
    "data/summary.json",
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        summary,
        file,
        indent=4
    )


# ==========================================
# 9. UPDATE HISTORICAL EARTHQUAKE RECORDS
# ==========================================

history_file = "data/history.json"

# Create a daily historical record
daily_record = {
    "date": report_date,
    "total_earthquakes": total_earthquakes,
    "average_magnitude": average_magnitude,
    "most_active_region": most_active_region,
    "regional_event_count": regional_event_count,
    "largest_magnitude": (
        float(largest_event["magnitude"])
        if largest_event is not None
        else None
    )
}


# Load existing history if available
if os.path.exists(history_file):

    with open(
        history_file,
        "r",
        encoding="utf-8"
    ) as file:

        history = json.load(file)

    if not isinstance(history, list):
        raise ValueError(
            "history.json must contain a JSON list."
        )

else:

    history = []


# Remove an existing record for this date
# This prevents duplicate dates when rerunning the script

history = [
    record for record in history
    if record.get("date") != report_date
]


# Add the latest daily record
history.append(daily_record)


# Sort records chronologically
history.sort(
    key=lambda record: record["date"]
)


# Save updated history
with open(
    history_file,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        history,
        file,
        indent=4
    )


# ==========================================
# 10. COMPLETION MESSAGE
# ==========================================

print("\n===== PIPELINE COMPLETED =====")

print("GeoJSON features:", len(features))

print("Historical records:", len(history))

print("\nGenerated files:")

print("- data/earthquakes.geojson")
print("- data/summary.json")
print("- data/history.json")

print("\nAll files generated successfully!")
