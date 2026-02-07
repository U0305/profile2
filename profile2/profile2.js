const bio = document.getElementById("bio");
const btn = document.getElementById("toggleBioBtn");

const longBio ="2000年生まれです。そのため2026年で26歳です。"
const shortBio ="2000年生まれです。"

btn.addEventListener("click", function() {
    if (btn.textContent === "もっと見る") {
        bio.textContent = longBio;
        btn.textContent = "閉じる";
    }

    else {
        bio.textContent = shortBio;
        btn.textContent = "もっと見る";
        }
});

const body = document.body;

document.getElementById("themeBlue").addEventListener("click", function() {
  body.classList.remove("theme-green", "theme-pink");
  body.classList.add("theme-blue");
});

document.getElementById("themeGreen").addEventListener("click", function() {
  body.classList.remove("theme-blue", "theme-pink");
  body.classList.add("theme-green");
});

document.getElementById("themePink").addEventListener("click", function() {
  body.classList.remove("theme-blue", "theme-green");
  body.classList.add("theme-pink");
});
