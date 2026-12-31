const micBtn = document.getElementById("micBtn");
const output = document.getElementById("output");
const loader = document.getElementById("loader");
const message = document.getElementById("message");

const NOT_RECOGNIZED = "Could not recognize speech. Try again.";
const ERRORS = {
  "not-allowed": "Microphone access is blocked. Allow it in your browser, then try again.",
  "audio-capture": "No microphone was found. Connect one, then try again.",
  "network": "Speech recognition could not connect. Check your internet, then try again.",
};

function setListening(isListening) {
  loader.hidden = !isListening;
  micBtn.disabled = isListening;
}

function showMessage(text) {
  message.textContent = text;
  message.hidden = !text;
}

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";

  micBtn.onclick = () => {
    output.value = "";
    showMessage("");
    setListening(true);
    recognition.start();
  };

  recognition.onresult = (event) => {
    output.value = event.results[0][0].transcript;
  };

  recognition.onerror = (event) => {
    showMessage(ERRORS[event.error] || NOT_RECOGNIZED);
  };

  // Always fires last, including when listening ends with no result and no error.
  recognition.onend = () => {
    setListening(false);
    if (!output.value && message.hidden) {
      showMessage(NOT_RECOGNIZED);
    }
    // Disabling the button dropped keyboard focus, so give it back.
    if (document.activeElement === document.body) {
      micBtn.focus();
    }
  };
} else {
  micBtn.disabled = true;
  showMessage("This browser does not support speech recognition. Try Chrome or Edge.");
}
