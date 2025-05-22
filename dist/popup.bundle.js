/******/ (() => { // webpackBootstrap
/*!**********************!*\
  !*** ./src/popup.js ***!
  \**********************/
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
  
/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wdXAuYnVuZGxlLmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLHVCQUF1QixFQUFFOztBQUV6QjtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLDZCQUE2Qiw0QkFBNEI7QUFDekQ7QUFDQSx5QkFBeUIsZ0JBQWdCO0FBQ3pDLEdBQUc7QUFDSCxDQUFDO0FBQ0QsRSIsInNvdXJjZXMiOlsid2VicGFjazovL2JvbWdhci1leHRlbnNpb24vLi9zcmMvcG9wdXAuanMiXSwic291cmNlc0NvbnRlbnQiOlsiZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJsYXVuY2hCdG5cIikuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgLy8gY29uc3Qgc2Vzc2lvbklkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzZXNzaW9uSWRcIikudmFsdWUudHJpbSgpO1xuICAvLyBGb3IgZGVtbzogdXNlIGEgc3RhdGljIHNlc3Npb24gSURcbiAgY29uc3Qgc2Vzc2lvbklkID0gXCIxMjM0NTZcIjtcblxuICAvLyBFeGFtcGxlIHZhbGlkYXRpb246IG11c3QgYmUgZXhhY3RseSA2IGRpZ2l0c1xuICBjb25zdCBpc1ZhbGlkID0gL15cXGR7Nn0kLy50ZXN0KHNlc3Npb25JZCk7XG5cbiAgaWYgKCFpc1ZhbGlkKSB7XG4gICAgYWxlcnQoXCJQbGVhc2UgZW50ZXIgYSB2YWxpZCA2LWRpZ2l0IHNlc3Npb24gSUQuXCIpO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIC8vIFNhdmUgc2Vzc2lvbklkIHRvIHN0b3JhZ2VcbiAgY2hyb21lLnN0b3JhZ2UubG9jYWwuc2V0KHsgYm9tZ2FyU2Vzc2lvbklkOiBzZXNzaW9uSWQgfSwgKCkgPT4ge1xuICAgIGxldCBib21nYXJVcmwgPSBcImh0dHBzOi8vc29zLndhbC1tYXJ0LmNvbVwiO1xuICAgIGNocm9tZS50YWJzLmNyZWF0ZSh7IHVybDogYm9tZ2FyVXJsIH0pO1xuICB9KTtcbn0pO1xuICAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=