"""Input parsing and validation for crop recommendations."""

FIELDS = {
    "nitrogen": ("Nitrogen", 0, 140),
    "phosphorus": ("Phosphorus", 0, 145),
    "potassium": ("Potassium", 0, 205),
    "temperature": ("Temperature", 0, 50),
    "humidity": ("Humidity", 0, 100),
    "ph": ("Soil pH", 0, 14),
    "rainfall": ("Rainfall", 0, 500),
}


class InputError(ValueError):
    """Raised when a crop form value is missing or outside its valid range."""


def parse_crop_inputs(payload: dict) -> dict[str, float]:
    if not isinstance(payload, dict):
        raise InputError("Send the crop conditions as a form.")

    values: dict[str, float] = {}
    for key, (label, minimum, maximum) in FIELDS.items():
        try:
            value = float(payload[key])
        except (KeyError, TypeError, ValueError):
            raise InputError(f"Enter a valid value for {label}.") from None
        if not minimum <= value <= maximum:
            raise InputError(f"{label} must be between {minimum} and {maximum}.")
        values[key] = value
    return values
