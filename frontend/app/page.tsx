
"use client";

import { useState } from "react";
import axios from "axios";

export default function Home() {

  const [message, setMessage] = useState("");
  const [response, setResponse] = useState<any>(null);
  const [language, setLanguage] = useState("en-US");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!message) return;

    setLoading(true);

    try {

      const res = await axios.post(
        "http://localhost:8000/chat",
        {
          message: message
        }
      );

      setResponse(res.data);
      const speech = new SpeechSynthesisUtterance(
  JSON.stringify(res.data.ai_response)
);

speech.lang = language;

window.speechSynthesis.speak(speech);
      console.log(res.data);
    } 

    catch (error: any) {

  console.log(error);

  alert("Backend connection failed");

}


    setLoading(false);
  };

  const startVoiceRecognition = () => {

  const SpeechRecognition =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {

    alert("Speech Recognition not supported in this browser");

    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = language;

  recognition.continuous = false;

  recognition.interimResults = false;

  recognition.start();

  recognition.onstart = () => {

    console.log("Voice recognition started");
  };

  recognition.onresult = (event: any) => {

    const transcript = event.results[0][0].transcript;

    console.log(transcript);

    setMessage(transcript);
  };

 recognition.onerror = (event: any) => {

  console.log(event.error);

  if (event.error !== "aborted") {

    alert("Voice recognition error: " + event.error);
  }
};
  recognition.onend = () => {

    console.log("Voice recognition ended");
  };
};

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white p-10">

     

      <h1 className="text-5xl font-bold mb-6 text-center">
        Real-Time Voice AI Agent
      </h1>
      <p className="text-center text-gray-300 mb-10">
  Real-Time Multilingual Clinical Appointment Booking AI Agent
</p>
      <select
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
  className="bg-gray-800 text-white p-3 rounded mb-4"
>
  <option value="en-US">English</option>
  <option value="ta-IN">Tamil</option>
  <option value="hi-IN">Hindi</option>
</select>

      <div className="flex gap-4 mb-6 items-center bg-gray-900 p-6 rounded-2xl shadow-2xl">

  <input
    className="p-4 rounded text-white bg-black w-full border border-white placeholder:text-gray-400"
    placeholder="Speak or type..."
    value={message}
    onChange={(e) => setMessage(e.target.value)}
  />

  <button
    onClick={startVoiceRecognition}
    className="bg-blue-500 px-6 py-4 rounded"
  >
    🎤
  </button>

</div>

      <button
        onClick={sendMessage}
        className="bg-green-500 px-6 py-3 rounded"
      >
        {loading ? "Processing..." : "Send"}
      </button>

      {response && (

        <div className="mt-10 bg-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-700">

          <h2 className="text-2xl mb-4">
            AI Response
          </h2>

         <div className="space-y-4">

  <p>
    <span className="font-bold text-green-400">
      Intent:
    </span>{" "}
    {response?.ai_response?.intent}
  </p>

  <p>
    <span className="font-bold text-blue-400">
      Doctor:
    </span>{" "}
    {response?.ai_response?.doctor}
  </p>

  <p>
    <span className="font-bold text-yellow-400">
      Date:
    </span>{" "}
    {response?.ai_response?.date}
  </p>

  <p>
    <span className="font-bold text-pink-400">
      Time:
    </span>{" "}
    {response?.ai_response?.time}
  </p>

  <p>
    <span className="font-bold text-purple-400">
      Booking Status:
    </span>{" "}
    {response?.booking_result?.success
      ? "Appointment Confirmed"
      : response?.booking_result?.message}
  </p>

</div>

        </div>
      )}

    </main>
  );
}