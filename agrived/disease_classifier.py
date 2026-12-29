"""A transparent image-feature demo for maize leaf screening.

This lightweight color heuristic is for interface demonstrations only. It is not
trained, validated, or suitable for diagnosing crop disease.
"""

from __future__ import annotations

from PIL import Image, UnidentifiedImageError


def classify_maize_leaf(stream) -> dict:
    try:
        image = Image.open(stream).convert("RGB")
        image.thumbnail((256, 256))
    except (UnidentifiedImageError, OSError) as exc:
        raise ValueError("The selected file is not a readable image.") from exc

    pixels = list(image.getdata())
    if not pixels:
        raise ValueError("The selected image is empty.")

    green = yellow = brown = 0
    for red, grn, blue in pixels:
        if grn > red * 1.08 and grn > blue * 1.05:
            green += 1
        elif red > grn * 0.82 and red > blue * 1.15 and red > 75:
            brown += 1
        elif red > grn * 0.88 and grn > blue * 1.05 and red > 100:
            yellow += 1

    total = len(pixels)
    green_ratio, yellow_ratio, brown_ratio = green / total, yellow / total, brown / total
    if brown_ratio > 0.13:
        label, note = "Possible leaf blight", "Brown tones were prominent in this image."
    elif yellow_ratio > 0.24:
        label, note = "Possible leaf rust", "Yellow or orange tones were prominent in this image."
    elif green_ratio > 0.42:
        label, note = "Mostly green foliage", "The image contains a large proportion of green pixels."
    else:
        label, note = "Needs closer inspection", "Color features did not clearly match a demo category."

    confidence = min(0.82, 0.45 + max(brown_ratio, yellow_ratio, green_ratio) * 0.35)
    return {
        "label": label,
        "confidence": round(confidence * 100),
        "note": note,
        "ratios": {
            "green": round(green_ratio * 100),
            "yellow": round(yellow_ratio * 100),
            "brown": round(brown_ratio * 100),
        },
        "disclaimer": "Prototype color heuristic only; not a validated disease diagnosis. Confirm findings with a local agricultural specialist.",
    }
