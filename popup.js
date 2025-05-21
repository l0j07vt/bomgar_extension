document.getElementById("launchBtn").addEventListener("click", () => {
  // const sessionId = document.getElementById("sessionId").value.trim();
  // For demo: use a static session ID
  const sessionId = "123456";

  // Example validation: must be exactly 6 digits
  const isValid = /^\d{6}$/.test(sessionId);

  if (!isValid) {
    alert("Please enter a valid 6-digit session ID.");
    return;
  }

  // Save sessionId to storage
  chrome.storage.local.set({ bomgarSessionId: sessionId }, () => {
    let bomgarUrl = "https://sos.wal-mart.com";
    chrome.tabs.create({ url: bomgarUrl });
  });
});
  