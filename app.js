document.getElementById("status").innerText = "App is running offline-ready";

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}