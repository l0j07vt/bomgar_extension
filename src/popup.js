document.getElementById("launchBtn").addEventListener("click", () => {
  try {
      let bomgarUrl = "https://sos.wal-mart.com";
      chrome.tabs.create({ url: bomgarUrl }, (tab) => {
        if (chrome.runtime.lastError) {
          console.error("Tab creation error:", chrome.runtime.lastError);
          alert("Failed to open Bomgar tab.");
        } else {
          console.log("Bomgar tab opened:", tab);
        }
      });
  } catch (err) {
    console.error("Unexpected error:", err);
    alert("An unexpected error occurred.");
  }
});
  