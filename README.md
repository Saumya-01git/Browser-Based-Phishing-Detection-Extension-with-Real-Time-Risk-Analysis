# Browser-Based Phishing Detection Extension with Real-Time Risk Analysis

## Project Overview

This project is a Chrome browser extension developed to identify potentially malicious and phishing websites using heuristic URL analysis. The extension analyzes the URL of the currently opened website and calculates a risk score based on common phishing indicators.

The main objective of this project is to help users recognize suspicious websites before entering sensitive information such as passwords, banking details, or personal data.

---

## Features

* Detects websites using HTTP instead of HTTPS
* Identifies URLs containing suspicious symbols such as "@"
* Detects IP address-based URLs
* Checks for unusually long URLs
* Detects hyphens in domain names
* Identifies common brand impersonation attempts
* Detects URL shortening services
* Searches for phishing-related keywords
* Calculates a risk score from 0–100%
* Displays warning messages for suspicious websites
* Provides reasons behind the generated risk score

---

## Technologies Used

* HTML
* CSS
* JavaScript
* Chrome Extension (Manifest V3)

---

## Project Structure

```text
├── manifest.json
├── popup.html
├── popup.css
└── popup.js
```

### File Description

* **manifest.json** – Configuration file for the Chrome extension.
* **popup.html** – User interface displayed when the extension icon is clicked.
* **popup.css** – Styling for the extension popup.
* **popup.js** – Contains phishing detection logic and risk analysis algorithms.

---

## Working Principle

1. The extension retrieves the URL of the currently active browser tab.
2. Multiple heuristic rules are applied to the URL.
3. Each suspicious characteristic contributes to the overall risk score.
4. The extension classifies the website as either:

   * Safe
   * Suspicious
5. The calculated score and detected indicators are displayed to the user.

---

## Phishing Indicators Used

The extension checks for:

* HTTP protocol usage
* Presence of "@" symbols
* IP address-based URLs
* Excessively long URLs
* Hyphenated domains
* Brand impersonation patterns
* URL shortening services
* Phishing-related keywords such as:

  * login
  * verify
  * update
  * secure
  * bank

---

## Sample Output

### Safe Website

```text
Website Appears Safe
Risk Score: 10%
```

### Suspicious Website

```text
Suspicious Website
Risk Score: 70%
```

Reasons:

* Uses HTTP instead of HTTPS
* Contains phishing keyword: "login"
* URL shortener detected

---

## Limitations

* Uses heuristic analysis only.
* Does not guarantee 100% phishing detection accuracy.
* Does not use machine learning or real-time threat intelligence feeds.
* Advanced phishing websites may bypass detection rules.

---

## Future Improvements

* Integration with machine learning models
* Real-time blacklist database support
* Website reputation checking APIs
* Browser notifications for high-risk websites
* Enhanced domain analysis techniques

---

## Learning Outcomes

Through this project, I learned:

* Chrome Extension Development
* Manifest V3 Architecture
* JavaScript DOM Manipulation
* URL Analysis Techniques
* Cybersecurity Fundamentals
* Frontend Development Concepts

---

## Author

Saumya

B.Tech Student

