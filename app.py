"""AgriVed: a small agricultural decision-support web application."""

from __future__ import annotations

from pathlib import Path

from flask import Flask, jsonify, render_template, request
from werkzeug.utils import secure_filename

from agrived.crop_recommender import recommend_crops
from agrived.database import get_recent_activity, initialize_database, save_activity
from agrived.disease_classifier import classify_maize_leaf
from agrived.validation import InputError, parse_crop_inputs

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 8 * 1024 * 1024
app.config["DATABASE"] = Path(app.root_path) / "instance" / "agrived.sqlite3"
ALLOWED_IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}
initialize_database(app.config["DATABASE"])


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/api/recommend")
def recommend():
    try:
        inputs = parse_crop_inputs(request.get_json(silent=True) or {})
    except InputError as exc:
        return jsonify({"error": str(exc)}), 400
    recommendations = recommend_crops(inputs)
    save_activity(
        app.config["DATABASE"],
        "crop",
        ", ".join(crop["crop"] for crop in recommendations[:2]),
        {"inputs": inputs, "recommendations": recommendations},
    )
    return jsonify({"recommendations": recommendations, "inputs": inputs})


@app.post("/api/classify")
def classify():
    image = request.files.get("image")
    if image is None or not image.filename:
        return jsonify({"error": "Choose a maize leaf image to continue."}), 400

    filename = secure_filename(image.filename)
    suffix = "." + filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    if suffix not in ALLOWED_IMAGE_EXTENSIONS:
        return jsonify({"error": "Use a PNG, JPG, JPEG, or WEBP image."}), 400

    try:
        result = classify_maize_leaf(image.stream)
    except (ValueError, OSError) as exc:
        return jsonify({"error": str(exc) or "That image could not be read."}), 400
    save_activity(
        app.config["DATABASE"],
        "leaf",
        result["label"],
        {key: value for key, value in result.items() if key != "disclaimer"},
    )
    return jsonify(result)


@app.get("/api/history")
def history():
    return jsonify({"activity": get_recent_activity(app.config["DATABASE"])})


@app.errorhandler(413)
def file_too_large(_error):
    return jsonify({"error": "Image is too large. Choose a file under 8 MB."}), 413


if __name__ == "__main__":
    app.run(debug=True)
