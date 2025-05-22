/******/ (() => { // webpackBootstrap
/*!******************************!*\
  !*** ./src/contentScript.js ***!
  \******************************/
chrome.storage.local.get('bomgarSessionId', (result) => {
  const sessionId = result.bomgarSessionId;
  if (sessionId) {
    // Example: auto-fill an input or trigger a function on the Bomgar page
    // You must know the correct selector or JS API for the Bomgar page
    const input = document.querySelector('input[id="access_key_pretty"]');
    if (input) {
      input.value = sessionId;
      // Optionally, submit the form or trigger the session start
      // document.querySelector('form').submit();
    }
    // Optionally, clear the sessionId after use
    chrome.storage.local.remove('bomgarSessionId');
  }
});
/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29udGVudFNjcmlwdC5idW5kbGUuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDLEUiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9ib21nYXItZXh0ZW5zaW9uLy4vc3JjL2NvbnRlbnRTY3JpcHQuanMiXSwic291cmNlc0NvbnRlbnQiOlsiY2hyb21lLnN0b3JhZ2UubG9jYWwuZ2V0KCdib21nYXJTZXNzaW9uSWQnLCAocmVzdWx0KSA9PiB7XG4gIGNvbnN0IHNlc3Npb25JZCA9IHJlc3VsdC5ib21nYXJTZXNzaW9uSWQ7XG4gIGlmIChzZXNzaW9uSWQpIHtcbiAgICAvLyBFeGFtcGxlOiBhdXRvLWZpbGwgYW4gaW5wdXQgb3IgdHJpZ2dlciBhIGZ1bmN0aW9uIG9uIHRoZSBCb21nYXIgcGFnZVxuICAgIC8vIFlvdSBtdXN0IGtub3cgdGhlIGNvcnJlY3Qgc2VsZWN0b3Igb3IgSlMgQVBJIGZvciB0aGUgQm9tZ2FyIHBhZ2VcbiAgICBjb25zdCBpbnB1dCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ2lucHV0W2lkPVwiYWNjZXNzX2tleV9wcmV0dHlcIl0nKTtcbiAgICBpZiAoaW5wdXQpIHtcbiAgICAgIGlucHV0LnZhbHVlID0gc2Vzc2lvbklkO1xuICAgICAgLy8gT3B0aW9uYWxseSwgc3VibWl0IHRoZSBmb3JtIG9yIHRyaWdnZXIgdGhlIHNlc3Npb24gc3RhcnRcbiAgICAgIC8vIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ2Zvcm0nKS5zdWJtaXQoKTtcbiAgICB9XG4gICAgLy8gT3B0aW9uYWxseSwgY2xlYXIgdGhlIHNlc3Npb25JZCBhZnRlciB1c2VcbiAgICBjaHJvbWUuc3RvcmFnZS5sb2NhbC5yZW1vdmUoJ2JvbWdhclNlc3Npb25JZCcpO1xuICB9XG59KTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=