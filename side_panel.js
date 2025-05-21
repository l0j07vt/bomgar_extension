// This script runs in the context of the side panel

document.addEventListener('DOMContentLoaded', () => {
  // Example: update content or add event listeners
  const contentDiv = document.getElementById('content');
  
  // Example button
  const button = document.createElement('button');
  button.textContent = 'Start Bomgar Session';
  button.addEventListener('click', () => {
    // Placeholder for launching a Bomgar session
    alert('Bomgar session would be launched here.');
  });

  contentDiv.appendChild(button);
});