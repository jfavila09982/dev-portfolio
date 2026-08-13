const commandText = "whoami ...";
const errorText = `whoami: extra operand ‘...’
Try 'whoami --help' for more information.`;

const commandElement = document.getElementById("typewriter-text");
const errorElement = document.getElementById("typewriter-error-who-am-i");

let firstTextIndex = 0;
let firstTextOccured = 0;

let secondTextIndex = 0;

const typingSpeed = 100; // Typing speed per character
const errorTypingSpeed = 0; // Faster speed for system response

function typeWriter() {
  // Step 1: Type the command line
  if (firstTextIndex < commandText.length) {
    commandElement.textContent += commandText.charAt(firstTextIndex);
    firstTextIndex++;
    firstTextOccured++;
    setTimeout(typeWriter, typingSpeed);
  } 
  // Step 2: Once command finishes, type the error response line
  else if (secondTextIndex < errorText.length) {
    errorElement.textContent += errorText.charAt(secondTextIndex);
    secondTextIndex++;
    setTimeout(typeWriter, errorTypingSpeed);
  }

  

}

window.onload = typeWriter;