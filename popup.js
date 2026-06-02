chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
  let currentURL = tabs[0].url;
  document.getElementById("url").innerText = currentURL;

  let analysis = analyzeURL(currentURL);
  showResult(analysis.score, analysis.reasons);
});

function analyzeURL(url) {
  let score = 0;
  let reasons = [];

  if (url.startsWith("http://")) {
    score += 20;
    reasons.push("Uses HTTP instead of HTTPS");
  }

  if (url.includes("@")) {
    score += 30;
    reasons.push("Contains '@' symbol");
  }

  if (url.match(/[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+/)) {
    score += 30;
    reasons.push("Uses IP address instead of domain");
  }

  if (url.length > 75) {
    score += 10;
    reasons.push("URL is very long");
  }

  if (url.includes("-")) {
    score += 10;
    reasons.push("Contains hyphen in domain");
  }

  if (url.includes("goog1e") || url.includes("amaz0n")) {
    score += 30;
    reasons.push("Possible brand impersonation");
  }

  if (url.includes("bit.ly") || url.includes("tinyurl")) {
    score += 20;
    reasons.push("URL shortener detected");
  }

  let phishingKeywords = ["login", "verify", "update", "secure", "bank"];
  phishingKeywords.forEach(word => {
    if (url.toLowerCase().includes(word)) {
      score += 10;
      reasons.push(`Contains phishing keyword: "${word}"`);
    }
  });

  if (score > 100) score = 100;

  return { score, reasons };
}

function showResult(score, reasons) {
  let result = document.getElementById("result");
  let reasonBox = document.getElementById("reasons");
  let explain = document.getElementById("explain");

  if (score >= 40) {
    result.innerHTML = `⚠️ Suspicious Website<br>Risk Score: ${score}%`;
    result.className = "status danger";
    explain.innerText = "Multiple phishing indicators detected.";
  } else {
    result.innerHTML = `✅ Website Appears Safe<br>Risk Score: ${score}%`;
    result.className = "status safe";
    explain.innerText = "No major phishing indicators found.";
  }

  reasonBox.innerHTML = "";
  reasons.forEach(r => {
    let li = document.createElement("li");
    li.innerText = r;
    reasonBox.appendChild(li);
  });
}
