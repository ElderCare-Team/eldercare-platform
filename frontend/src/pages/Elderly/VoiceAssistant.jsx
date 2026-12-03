
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Mic,
  MicOff,
  Volume2,
  Heart,
  Phone,
  CalendarDays,
  Clock,
  MessageCircle,
  Send,
  Bot,
  UserRound,
} from "lucide-react";

const VoiceAssistant = () => {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Welcome to ElderCare. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-IN";

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
      };

      recognition.onend = () => setListening(false);
      recognition.onerror = () => setListening(false);

      recognitionRef.current = recognition;
    }

    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speak = (text) => {
    if (!("speechSynthesis" in window)) {
      alert("Speech output is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 0.9;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const getResponse = (message) => {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
      return "Hello! I am your ElderCare assistant. How are you feeling today?";
    }

    if (text.includes("medicine") || text.includes("tablet")) {
      return "Please follow your prescribed medicine schedule. I can help you remember your medicines, but I cannot confirm your medication instructions.";
    }

    if (text.includes("caregiver") || text.includes("helper")) {
      return "You can find caregivers from the Find Caregiver section. Would you like to explore available caregivers?";
    }

    if (text.includes("booking") || text.includes("appointment")) {
      return "You can check your caregiver bookings in the My Bookings section.";
    }

    if (text.includes("time") || text.includes("date")) {
      return `Today's date is ${new Date().toLocaleDateString("en-IN")}.`;
    }

    if (text.includes("emergency") || text.includes("help")) {
      return "If you are in immediate danger or need urgent medical help, please contact local emergency services or your emergency contact now.";
    }

    if (text.includes("thank")) {
      return "You're very welcome! I am always happy to help.";
    }

    return "I am here to help. You can ask me about medicines, caregiver bookings, or finding a caregiver.";
  };

  const sendMessage = (message = input) => {
    const trimmed = message.trim();
    if (!trimmed) return;

    const response = getResponse(trimmed);

    setMessages((previous) => [
      ...previous,
      { role: "user", text: trimmed },
      { role: "assistant", text: response },
    ]);

    setInput("");
    speak(response);
  };

  const startListening = () => {
    if (!recognitionRef.current) {
      alert("Voice input is not supported in this browser. Please use the text box instead.");
      return;
    }

    try {
      setListening(true);
      recognitionRef.current.start();
    } catch {
      setListening(false);
    }
  };

  const suggestions = [
    "Remind me about my medicines",
    "Show my bookings",
    "Find a caregiver",
    "I need help",
  ];

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-4 md:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <button
          onClick={() => navigate("/elderly/dashboard")}
          className="mb-5 flex items-center gap-2 text-sm text-gray-600 hover:text-[#087F8C]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#087F8C]/10 text-[#087F8C]">
            <Bot size={42} />
          </div>

          <h1 className="text-3xl font-bold text-[#171A1F]">
            ElderCare Voice Assistant
          </h1>

          <p className="mt-2 text-gray-500">
            Your friendly assistant for everyday care and support.
          </p>
        </div>

        {/* Voice Control */}
        <section className="mb-6 rounded-2xl bg-white p-7 text-center shadow-sm">
          <div className="relative mx-auto mb-5 flex h-32 w-32 items-center justify-center">
            {listening && (
              <div className="absolute inset-0 animate-ping rounded-full bg-[#087F8C]/20" />
            )}

            <button
              onClick={startListening}
              disabled={listening}
              className={`relative flex h-24 w-24 items-center justify-center rounded-full text-white shadow-lg transition ${
                listening
                  ? "bg-red-500"
                  : "bg-[#087F8C] hover:bg-[#066b75]"
              }`}
              aria-label="Start voice input"
            >
              {listening ? <MicOff size={38} /> : <Mic size={38} />}
            </button>
          </div>

          <h2 className="text-xl font-bold text-[#171A1F]">
            {listening
              ? "Listening to you..."
              : speaking
              ? "Speaking..."
              : "Tap the microphone to talk"}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {listening
              ? "Please speak clearly."
              : "You can also type your message below."}
          </p>

          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-[#087F8C]">
            <Volume2 size={18} />
            Voice assistance enabled where supported
          </div>
        </section>

        {/* Suggestions */}
        <section className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 font-bold text-[#171A1F]">
            How can I help you?
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => sendMessage(suggestion)}
                className="rounded-xl border border-gray-200 p-4 text-left text-sm text-gray-700 transition hover:border-[#087F8C] hover:bg-[#087F8C]/5"
              >
                <MessageCircle
                  size={18}
                  className="mb-2 text-[#087F8C]"
                />
                {suggestion}
              </button>
            ))}
          </div>
        </section>

        {/* Chat Area */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-5 font-bold text-[#171A1F]">
            Conversation
          </h3>

          <div className="mb-5 max-h-96 space-y-4 overflow-y-auto">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#087F8C]/10 text-[#087F8C]">
                    <Bot size={20} />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl p-4 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-[#087F8C] text-white"
                      : "bg-[#F5F3EE] text-gray-700"
                  }`}
                >
                  {message.text}
                </div>

                {message.role === "user" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                    <UserRound size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Type your message here..."
              className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#087F8C]"
            />

            <button
              onClick={() => sendMessage()}
              disabled={!input.trim()}
              className="rounded-xl bg-[#087F8C] px-4 text-white hover:bg-[#066b75] disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={20} />
            </button>
          </div>
        </section>

        {/* Quick Navigation */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            onClick={() => navigate("/elderly/bookings")}
            className="flex items-center justify-center gap-2 rounded-xl bg-white p-4 font-medium text-[#171A1F] shadow-sm hover:text-[#087F8C]"
          >
            <CalendarDays size={19} />
            My Bookings
          </button>

          <button
            onClick={() => navigate("/elderly/find-caregiver")}
            className="flex items-center justify-center gap-2 rounded-xl bg-white p-4 font-medium text-[#171A1F] shadow-sm hover:text-[#087F8C]"
          >
            <Heart size={19} />
            Find Caregiver
          </button>
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-gray-500">
          This is a frontend demonstration. It uses browser voice features
          and sample responses, not a connected AI assistant or emergency
          service.
        </p>
      </div>
    </div>
  );
};

export default VoiceAssistant;
