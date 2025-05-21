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