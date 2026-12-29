const cropForm = document.querySelector("#crop-form");
const cropResult = document.querySelector("#crop-result");
const imageForm = document.querySelector("#image-form");
const diseaseResult = document.querySelector("#disease-result");
const imageInput = document.querySelector("#leaf-image");
const uploadZone = document.querySelector(".upload-zone");
const preview = document.querySelector("#image-preview");
const historyList = document.querySelector("#history-list");
const languageSelect = document.querySelector("#language");
const themeToggle = document.querySelector("#theme-toggle");

const translations = {
  en: {
    workspace: "Workspace", overview: "Overview", decisionSupport: "Decision support", language: "Language",
    switchToDark: "Switch to dark theme", switchToLight: "Switch to light theme",
    workspaceCaption: "WORKSPACE", navOverview: "Overview", navCrop: "Crop advisor", navLeaf: "Leaf health",
    growingTogether: "Growing together", helpCopy: "Simple insights for a more resilient harvest.",
    farmWorkspace: "Farm workspace", fieldManager: "Field manager",
    companion: "YOUR AGRICULTURAL COMPANION", goodDecisions: "Good decisions", growHere: "grow here.",
    welcomeCopy: "A clearer view of your field conditions, with practical guidance for the season ahead.",
    exploreField: "Explore your field", fieldNote: "FIELD NOTE 01", healthySeasons: "Healthy soil.<br>Stronger seasons.",
    fieldTools: "FIELD TOOLS", whatKnow: "What would you like to know?", twoWays: "Two ways to get started",
    soilClimate: "SOIL + CLIMATE", findCrop: "Find your next crop",
    cropDescription: "Match your field conditions to crops that may be a good fit.", soilNutrients: "SOIL NUTRIENTS",
    fieldConditions: "FIELD CONDITIONS", nitrogen: "Nitrogen", phosphorus: "Phosphorus", potassium: "Potassium",
    temperature: "Temp ", humidity: "Humidity ", soilPh: "Soil pH", rainfall: "Rain ",
    getSuggestions: "Get crop suggestions", maizeLeaf: "MAIZE LEAF", checkLeaf: "Check a leaf image",
    leafDescription: "Upload a maize leaf photo for a quick visual screening demo.", dropImage: "Drop an image here",
    orBrowse: "or", browseFiles: "browse files", fileTypes: "PNG, JPG or WEBP · up to 8 MB",
    screenLeaf: "Screen leaf image", prototypeNote: "Prototype color screening only. Results are not a validated diagnosis.",
    localHistory: "LOCAL HISTORY", recentActivity: "Recent activity", refresh: "Refresh",
    footerDescription: "Agricultural decision support prototype", footerTagline: "Built for informed field decisions",
    bestFit: "Best fit for these conditions", topMatches: "top 3 matches", inRange: "conditions in range",
    cropFootnote: "Similarity to broad growing ranges, not a yield forecast. Check local conditions before planting.",
    confidence: "demo confidence", features: "Color features", green: "green", yellow: "yellow", brown: "brown",
    historyEmpty: "Your saved recommendations and leaf screenings will appear here.", cropActivity: "Crop suggestions",
    leafActivity: "Leaf screening", saved: "Saved locally", historyError: "Could not load local history.",
    chooseImage: "Choose a maize leaf image to continue.", imageOnly: "Choose an image file to continue.",
    unreadableImage: "The selected file is not a readable image.", notDiagnosis: "Prototype only; not a validated diagnosis.",
    leafLabels: {
      "Possible leaf blight": "Possible leaf blight", "Possible leaf rust": "Possible leaf rust",
      "Mostly green foliage": "Mostly green foliage", "Needs closer inspection": "Needs closer inspection",
    },
    leafNotes: {
      "Possible leaf blight": "Brown tones were prominent in this image.",
      "Possible leaf rust": "Yellow or orange tones were prominent in this image.",
      "Mostly green foliage": "The image contains a large proportion of green pixels.",
      "Needs closer inspection": "Color features did not clearly match a demo category.",
    },
    crops: { Rice: "Rice", Maize: "Maize", Wheat: "Wheat", Chickpea: "Chickpea", Cotton: "Cotton", Groundnut: "Groundnut", "Mung bean": "Mung bean", Banana: "Banana" },
    groups: { Cereal: "Cereal", Pulse: "Pulse", Fiber: "Fiber", Oilseed: "Oilseed", Fruit: "Fruit" },
  },
  hi: {
    workspace: "कार्यस्थान", overview: "अवलोकन", decisionSupport: "कृषि निर्णय सहायता", language: "भाषा",
    switchToDark: "डार्क थीम चालू करें", switchToLight: "लाइट थीम चालू करें",
    workspaceCaption: "कार्यस्थान", navOverview: "अवलोकन", navCrop: "फसल सलाहकार", navLeaf: "पत्ती स्वास्थ्य",
    growingTogether: "साथ मिलकर आगे बढ़ें", helpCopy: "बेहतर और मजबूत फसल के लिए सरल जानकारी।",
    farmWorkspace: "खेत कार्यस्थान", fieldManager: "खेत प्रबंधक",
    companion: "आपका कृषि साथी", goodDecisions: "अच्छे फैसले", growHere: "यहीं से बढ़ें।",
    welcomeCopy: "अपने खेत की स्थितियों को समझें और आने वाले मौसम के लिए उपयोगी सुझाव पाएं।",
    exploreField: "अपने खेत को देखें", fieldNote: "खेत की जानकारी 01", healthySeasons: "स्वस्थ मिट्टी।<br>बेहतर मौसम।",
    fieldTools: "खेत के उपकरण", whatKnow: "आप क्या जानना चाहते हैं?", twoWays: "शुरू करने के दो तरीके",
    soilClimate: "मिट्टी + मौसम", findCrop: "अगली फसल चुनें",
    cropDescription: "अपने खेत की स्थितियों के अनुसार उपयुक्त फसलों के सुझाव पाएं।", soilNutrients: "मिट्टी के पोषक तत्व",
    fieldConditions: "खेत की स्थितियां", nitrogen: "नाइट्रोजन", phosphorus: "फॉस्फोरस", potassium: "पोटैशियम",
    temperature: "तापमान ", humidity: "नमी ", soilPh: "मिट्टी का pH", rainfall: "वर्षा ",
    getSuggestions: "फसल सुझाव देखें", maizeLeaf: "मक्का पत्ती", checkLeaf: "पत्ती की तस्वीर जांचें",
    leafDescription: "त्वरित दृश्य जांच के लिए मक्का पत्ती की तस्वीर अपलोड करें।", dropImage: "तस्वीर यहां छोड़ें",
    orBrowse: "या", browseFiles: "फ़ाइल चुनें", fileTypes: "PNG, JPG या WEBP · अधिकतम 8 MB",
    screenLeaf: "पत्ती की जांच करें", prototypeNote: "यह केवल शुरुआती रंग-आधारित जांच है। परिणाम प्रमाणित निदान नहीं हैं।",
    localHistory: "स्थानीय इतिहास", recentActivity: "हाल की गतिविधि", refresh: "ताज़ा करें",
    footerDescription: "कृषि निर्णय सहायता प्रोटोटाइप", footerTagline: "बेहतर खेत निर्णयों के लिए",
    bestFit: "इन स्थितियों के लिए बेहतर फसलें", topMatches: "शीर्ष 3 सुझाव", inRange: "स्थितियां अनुकूल",
    cropFootnote: "यह सामान्य फसल स्थितियों से समानता है, उपज का अनुमान नहीं। बुवाई से पहले स्थानीय सलाह लें।",
    confidence: "डेमो विश्वास स्तर", features: "रंग विशेषताएं", green: "हरा", yellow: "पीला", brown: "भूरा",
    historyEmpty: "आपके सहेजे गए फसल सुझाव और पत्ती जांच यहां दिखेंगे।", cropActivity: "फसल सुझाव",
    leafActivity: "पत्ती जांच", saved: "स्थानीय रूप से सहेजा गया", historyError: "स्थानीय इतिहास लोड नहीं हो सका।",
    chooseImage: "जारी रखने के लिए मक्का पत्ती की तस्वीर चुनें।", imageOnly: "कृपया एक तस्वीर फ़ाइल चुनें।",
    unreadableImage: "चुनी गई फ़ाइल पढ़ने योग्य तस्वीर नहीं है।", notDiagnosis: "यह शुरुआती प्रोटोटाइप है; प्रमाणित निदान नहीं।",
    leafLabels: {
      "Possible leaf blight": "पत्ती झुलसा रोग की संभावना", "Possible leaf rust": "पत्ती रतुआ की संभावना",
      "Mostly green foliage": "अधिकांश पत्ती हरी दिखती है", "Needs closer inspection": "और ध्यान से जांच आवश्यक",
    },
    leafNotes: {
      "Possible leaf blight": "इस तस्वीर में भूरे रंग अधिक दिखाई दिए।",
      "Possible leaf rust": "इस तस्वीर में पीले या नारंगी रंग अधिक दिखाई दिए।",
      "Mostly green foliage": "तस्वीर में हरे रंग के पिक्सेल अधिक हैं।",
      "Needs closer inspection": "रंगों से डेमो श्रेणी स्पष्ट नहीं हो सकी।",
    },
    crops: { Rice: "चावल", Maize: "मक्का", Wheat: "गेहूं", Chickpea: "चना", Cotton: "कपास", Groundnut: "मूंगफली", "Mung bean": "मूंग", Banana: "केला" },
    groups: { Cereal: "अनाज", Pulse: "दलहन", Fiber: "रेशा", Oilseed: "तिलहन", Fruit: "फल" },
  },
};

let language = localStorage.getItem("agrived-language") || "en";

function t(key) {
  return translations[language][key] || translations.en[key] || key;
}

function applyTheme(theme) {
  const activeTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = activeTheme;
  localStorage.setItem("agrived-theme", activeTheme);
  const label = activeTheme === "dark" ? t("switchToLight") : t("switchToDark");
  themeToggle.textContent = activeTheme === "dark" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
  document.querySelector('meta[name="theme-color"]').content = activeTheme === "dark" ? "#111913" : "#f4f6ef";
}

function applyLanguage(nextLanguage) {
  language = translations[nextLanguage] ? nextLanguage : "en";
  localStorage.setItem("agrived-language", language);
  languageSelect.value = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.innerHTML = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-label]").forEach((label) => {
    const key = label.dataset.i18nLabel;
    label.firstChild.textContent = t(key);
  });
  document.querySelector(".nav-caption").textContent = t("workspaceCaption");
  document.querySelectorAll(".nav-link").forEach((link, index) => {
    link.lastChild.textContent = ` ${t(["navOverview", "navCrop", "navLeaf"][index])}`;
  });
  document.querySelector(".help-card strong").textContent = t("growingTogether");
  document.querySelector(".help-card p").textContent = t("helpCopy");
  document.querySelector(".profile strong").textContent = t("farmWorkspace");
  document.querySelector(".profile small").textContent = t("fieldManager");
  document.querySelector("#language").setAttribute("aria-label", t("language"));
  const activeTheme = document.documentElement.dataset.theme || "light";
  const themeLabel = activeTheme === "dark" ? t("switchToLight") : t("switchToDark");
  themeToggle.setAttribute("aria-label", themeLabel);
  themeToggle.title = themeLabel;
  document.title = language === "hi" ? "AgriVed · कृषि निर्णय सहायता" : "AgriVed · Field decisions, made clearer";
  if (cropResult.dataset.payload) renderCropResult(JSON.parse(cropResult.dataset.payload));
  if (diseaseResult.dataset.payload) renderDiseaseResult(JSON.parse(diseaseResult.dataset.payload));
  loadHistory();
}

function showMessage(element, message) {
  element.className = "result-panel visible error";
  element.textContent = message;
}

function setLoading(form, loading) {
  form.classList.toggle("loading", loading);
  const button = form.querySelector("button[type='submit']");
  if (button) button.disabled = loading;
}

function renderCropResult(data) {
  cropResult.dataset.payload = JSON.stringify(data);
  cropResult.className = "result-panel visible";
  cropResult.innerHTML = `<div class="result-heading">${t("bestFit")} <small>${t("topMatches")}</small></div>${data.recommendations
    .map(
      (crop) => `<div class="crop-result-row">
        <span class="crop-emoji">${crop.icon}</span>
        <div><div class="crop-name">${translations[language].crops[crop.crop] || crop.crop}</div><div class="crop-group">${translations[language].groups[crop.group] || crop.group} · ${crop.matches}/7 ${t("inRange")}</div></div>
        <div><div class="score">${crop.score}%</div><div class="score-track"><i style="width:${crop.score}%"></i></div></div>
      </div>`,
    )
    .join("")}<div class="result-footnote">${t("cropFootnote")}</div>`;
}

function renderDiseaseResult(data) {
  diseaseResult.dataset.payload = JSON.stringify(data);
  diseaseResult.className = "result-panel visible disease-result";
  const label = translations[language].leafLabels[data.label] || data.label;
  const note = translations[language].leafNotes[data.label] || data.note;
  diseaseResult.innerHTML = `<strong>${label} · ${data.confidence}% ${t("confidence")}</strong><span>${note}</span><p>${t("features")} — ${t("green")} ${data.ratios.green}%, ${t("yellow")} ${data.ratios.yellow}%, ${t("brown")} ${data.ratios.brown}%.</p><p>${t("notDiagnosis")}</p>`;
}

function makeHistoryRow(item) {
  const row = document.createElement("article");
  row.className = "history-row";
  const icon = document.createElement("span");
  icon.className = "history-icon";
  icon.textContent = item.kind === "crop" ? "✳" : "⌁";
  const copy = document.createElement("div");
  copy.className = "history-copy";
  const title = document.createElement("strong");
  title.textContent = item.kind === "crop" ? t("cropActivity") : t("leafActivity");
  const summary = document.createElement("span");
  summary.textContent = item.kind === "crop"
    ? item.details.recommendations.slice(0, 2).map((crop) => translations[language].crops[crop.crop] || crop.crop).join(" · ")
    : translations[language].leafLabels[item.summary] || item.summary;
  copy.append(title, summary);
  const time = document.createElement("time");
  time.dateTime = item.created_at;
  time.textContent = new Date(item.created_at).toLocaleString(language === "hi" ? "hi-IN" : "en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  row.append(icon, copy, time);
  return row;
}

async function loadHistory() {
  try {
    const response = await fetch("/api/history");
    if (!response.ok) throw new Error("history");
    const data = await response.json();
    historyList.replaceChildren();
    if (!data.activity.length) {
      historyList.textContent = t("historyEmpty");
      historyList.classList.add("empty");
      return;
    }
    historyList.classList.remove("empty");
    data.activity.forEach((item) => historyList.append(makeHistoryRow(item)));
  } catch {
    historyList.textContent = t("historyError");
    historyList.classList.add("empty");
  }
}

cropForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(cropForm).entries());
  setLoading(cropForm, true);
  cropResult.className = "result-panel";

  try {
    const response = await fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not get crop suggestions.");
    renderCropResult(data);
    loadHistory();
  } catch (error) {
    showMessage(cropResult, error.message);
  } finally {
    setLoading(cropForm, false);
  }
});

function showPreview(file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showMessage(diseaseResult, t("imageOnly"));
    imageInput.value = "";
    preview.className = "image-preview";
    return;
  }
  const imageUrl = URL.createObjectURL(file);
  preview.className = "image-preview visible";
  preview.replaceChildren();
  const image = document.createElement("img");
  image.src = imageUrl;
  image.alt = language === "hi" ? "चुनी गई पत्ती की तस्वीर" : "Selected leaf preview";
  const name = document.createElement("span");
  name.textContent = file.name;
  preview.append(image, name);
  diseaseResult.className = "result-panel";
  delete diseaseResult.dataset.payload;
}

imageInput.addEventListener("change", () => showPreview(imageInput.files[0]));
uploadZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  uploadZone.classList.add("dragging");
});
uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("dragging"));
uploadZone.addEventListener("drop", (event) => {
  event.preventDefault();
  uploadZone.classList.remove("dragging");
  const [file] = event.dataTransfer.files;
  if (file) {
    const transfer = new DataTransfer();
    transfer.items.add(file);
    imageInput.files = transfer.files;
    showPreview(file);
  }
});

imageForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!imageInput.files.length) {
    showMessage(diseaseResult, t("chooseImage"));
    return;
  }
  setLoading(imageForm, true);
  diseaseResult.className = "result-panel";

  try {
    const response = await fetch("/api/classify", {
      method: "POST",
      body: new FormData(imageForm),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not screen this image.");
    renderDiseaseResult(data);
    loadHistory();
  } catch (error) {
    showMessage(diseaseResult, error.message);
  } finally {
    setLoading(imageForm, false);
  }
});

languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});
document.querySelector("#refresh-history").addEventListener("click", loadHistory);
applyTheme(localStorage.getItem("agrived-theme") || "light");
applyLanguage(language);
