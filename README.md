# AgriVed

AgriVed is a local agricultural decision-support web app. It includes a crop-condition recommender, a maize leaf image screening demo, English and Hindi interface text, and a local history view.

## Run on Windows

From this project directory, open PowerShell and run:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

If PowerShell blocks activation, you can allow it for the current terminal session and activate again:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
```

Open <http://127.0.0.1:5000>. Stop the local server with `Ctrl+C`.

## Local database

AgriVed uses **SQLite** through Python's built-in `sqlite3` module. The database is created automatically at `instance/agrived.sqlite3` the first time the app starts. It stores recent crop inputs and suggestions, plus leaf screening labels and feature summaries. Uploaded image files are not stored. The database is local to this project and is ignored by Git.

To clear the temporary local history, stop the app and delete `instance/agrived.sqlite3`. The app creates a clean database on the next start. The `instance` folder itself can stay in place.

## Project layout

```text
app.py                         Flask routes and API
agrived/crop_recommender.py    Explainable crop profile scoring
agrived/database.py            Local SQLite history
agrived/disease_classifier.py  Maize image color-feature demo
agrived/validation.py          Crop input validation
templates/index.html           Page structure
static/css/styles.css          Responsive styling
static/js/app.js               Interactions, history, English/Hindi text
```

## Scope and limitations

Crop suggestions compare entered NPK, climate, pH, and rainfall values with broad illustrative ranges. Their score is a similarity indicator, not a yield prediction. The maize image screen uses simple pixel-color rules; it is not a trained or validated disease model and should not be used as a diagnosis. English and Hindi interface text are included. The crop and disease reference data are shared across both languages.
