/**
 * @jest-environment jsdom
 */

// const popup = require('./src/popup.js');


describe('popup.js', () => {
  let launchBtn;
  let originalChrome;
  let alertMock;

  beforeEach(() => {
    // Mock DOM
    document.body.innerHTML = `
      <button id="launchBtn"></button>
    `;
    launchBtn = document.getElementById('launchBtn');

    // Mock chrome API
    originalChrome = global.chrome;
    global.chrome = {
      storage: {
        local: {
          set: jest.fn((obj, cb) => cb && cb())
        }
      },
      tabs: {
        create: jest.fn((options, callback) => {
          // Simulate successful tab creation
          const mockTab = { id: 1, url: options.url }; // Create a mock tab object
          // Ensure chrome.runtime.lastError is not set for a successful case
          global.chrome.runtime = { lastError: undefined };
          if (callback) {
            callback(mockTab); // Execute the callback with the mock tab
          }
        })
      },
      // Add a mock for chrome.runtime as it's checked in the source
      runtime: {
        lastError: undefined // Initialize lastError as undefined
      }
    };

    // Mock alert
    alertMock = jest.spyOn(window, 'alert').mockImplementation(() => {});

    // Import popup.js after mocks are set up
    jest.resetModules();
    require('../src/popup.js');
  });

  afterEach(() => {
    // Restore mocks
    global.chrome = originalChrome;
    alertMock.mockRestore();
    jest.resetModules();
  });

  test('clicking launchBtn triggers chrome.tabs', () => {
    // Simulate click
    launchBtn.click();

    expect(global.chrome.tabs.create.mock.calls[0][0]).toEqual({
      url: "https://sos.wal-mart.com"
    });
    expect(alertMock).not.toHaveBeenCalled();
  });
});
