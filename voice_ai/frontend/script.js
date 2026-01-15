



const micBtn = document.getElementById("micBtn");
const output = document.getElementById("output");
const loader = document.getElementById("loader");

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";

micBtn.onclick = () => {
  loader.style.display = "block";
  output.value = "";
  recognition.start();
};

recognition.onresult = (event) => {
  output.value = event.results[0][0].transcript;
  loader.style.display = "none";
};

recognition.onerror = () => {
  loader.style.display = "none";
  alert("Could not recognize speech");
};
