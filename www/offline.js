const LIVE_URL = "https://uabc.app";

function openCampusApp() {
  window.location.replace(LIVE_URL);
}

document.getElementById("retry")?.addEventListener("click", openCampusApp);

if (navigator.onLine) {
  openCampusApp();
}

window.addEventListener("online", openCampusApp);
