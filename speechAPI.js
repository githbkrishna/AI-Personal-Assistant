
const startButton = document.getElementById("startButton");
const outputText = document.getElementById("outputText");

// Check if the API is supported
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = false;

  recognition.onresult = async (event) => {
    const transcript = event.results[0][0].transcript;
    outputText.textContent = transcript;
    console.log("Voice input:", transcript);
    const result = await callGeminiAPI(transcript);
    console.log(result);
    const text = result.candidates[0].content.parts[0].text;
    console.log(text);

    speak(text);
  };

  recognition.onerror = (event) => {
    if (event.error === "no-speech") {
      outputText.textContent =
        "No speech detected. Please try again and speak into the microphone.";
    } else {
      outputText.textContent = "Speech recognition error: " + event.error;
    }
    console.error("Speech recognition error:", event.error);
  };

  startButton.addEventListener("click", () => {
    recognition.start();
    outputText.textContent = "Listening...";
    // speak();
  });

  async function callGeminiAPI() {

    const body = {
      system_instruction: {
        "parts": [
          {
            "text": "You are an AI friend of my mother who likes my mother. she is very cute and simple. You interact with you in voice and the text that you are given is a transcription of what user has said. you have to reply in short ans that can be converted back to voice and played to the user. add emotions in your text."
          }
        ]
      },
      contents: [
        {
          "parts": [{ text: "Explain how AI works in a few words" }]
        }
      ]
    };

    const API_KEY = "AIzaSyA9XguOjjfViybJTJ8KR-w75zgdUx3WPGc";
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return await response.json();

  }

  async function speak(text) {
    const API_KEY = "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";
    const response = await fetch("https://api.openai.com/v1/audio/speech", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts",
        voice: "nova",
        input: text,
        instructions: "Speak in a cheerful and positive tone.",
        response_format: "mp3",
      }),
    })

    const audioContent = await response.blob();
    const url = URL.createObjectURL(audioContent);
    const audio = document.getElementById('audio');
    audio.src = url;
    audio.play();
  }


} else {
  outputText.textContent =
    "Speech recognition not supported in this browser.";
}

let speech = new SpeechSynthesisUtterance();

voices = [];
let voiceSe1ect = document.querySe1ector("select");
window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
  speech.voice = voices[0];

  voices.forEach((voice, i) => (voiceSe1ect.options[i] = new Option(voice.name, i)));
}

voiceSe1ect.addEventListener("change ", () => {
  speech.voice = voices[voiceSe1ect.value];
});
window.speechSynthesis.speak(speech);