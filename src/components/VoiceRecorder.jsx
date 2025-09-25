import React, { useRef, useState } from "react";

export default function VoiceRecorder({ onRecord }) {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    audioChunks.current = [];
    mediaRecorderRef.current.ondataavailable = (e) => {
      audioChunks.current.push(e.data);
    };
    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(audioChunks.current, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      setAudioURL(url);
      if (onRecord) onRecord(blob);
    };
    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <div style={{ marginTop: "1em" }}>
      <button
        type="button"
        onClick={recording ? stopRecording : startRecording}
        style={{
          background: recording ? "#a78bfa" : "#e0e7ff",
          border: "none",
          borderRadius: "50%",
          width: 56,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: recording ? "0 0 0 4px #ddd" : "none",
          transition: "background 0.2s"
        }}
        title={recording ? "Arrêter l'enregistrement" : "Enregistrer un message vocal"}
      >
        {/* Icône micro SVG */}
        <svg width="32" height="32" viewBox="0 0 24 24" fill={recording ? "#fff" : "#6366f1"}>
          <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a1 1 0 1 0-2 0 5 5 0 0 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.92V21a1 1 0 1 0 2 0v-2.08A7 7 0 0 0 17 12z"/>
        </svg>
      </button>
      {audioURL && (
        <div style={{ marginTop: "0.5em" }}>
          <audio controls src={audioURL} />
        </div>
      )}
    </div>
  );
}