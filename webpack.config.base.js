const path = require('path');

module.exports = {
  entry: {
    contentScript: './src/contentScript.js',
    popup: './src/popup.js',
    side_panel: './src/side_panel.js'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].bundle.js'
  }
};