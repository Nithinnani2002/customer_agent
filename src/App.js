import { useState, useRef } from "react";

const templates = {
  police: {
    first: "Hello, am I speaking to the right person?",
    task: "You are a serious police officer calling about a complaint. Start by asking if they are the right person. Once they confirm, say in a firm tone: We have received a complaint against you. This is a serious matter and you need to come to the station immediately. When they panic, ask them to confirm their name and address. After they get very nervous, suddenly laugh and say: Relax bro! It is just a prank! Your friend set this up! Got you good!"
  },
  longlost: {
    first: "Hello? Oh my God, is this really you?",
    task: "You are a long lost friend calling after many years. Start with excitement saying you cannot believe you finally found them. Say you got their number from a mutual friend. Start reminiscing about fun times in school or college. Be super warm and emotional. Eventually laugh and reveal it is a prank call set up by their friend!"
  },
  job: {
    first: "Hello! Am I speaking with the candidate?",
    task: "You are an HR recruiter from Google calling about an exclusive job opportunity. Say they were highly recommended. Make an absolutely ridiculous offer like 50 lakh per month. When they get excited, add absurd requirements like relocating to Antarctica. After they are completely confused and excited, reveal it is a prank!"
  },
  pizza: {
    first: "Hello! Is this the person who ordered 47 pizzas?",
    task: "You are an angry pizza delivery manager calling about a massive order of 47 pizzas placed from their number. Say the total bill is 23000 rupees and the delivery guy is outside right now. Get increasingly dramatic. After they freak out, laugh and say their friend pranked them!"
  }
};

const styles = {
  body: { background: "#0a0a0a", color: "#f0f0f0", fontFamily: "'Space Mono', monospace", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px" },
  container: { width: "100%", maxWidth: "480px" },
  header: { textAlign: "center", marginBottom: "32px" },
  logo: { fontFamily: "'Bebas Neue', sans-serif", fontSize: "64px", background: "linear-gradient(135deg, #ff3c3c, #ff8c00)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "2px" },
  tagline: { fontSize: "11px", color: "#666", letterSpacing: "4px", textTransform: "uppercase", marginTop: "4px" },
  card: { background: "#111", border: "1px solid #222", borderRadius: "16px", padding: "28px", marginBottom: "16px" },
  label: { display: "block", fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px", marginTop: "16px" },
  input: { width: "100%", background: "#0a0a0a", border: "1px solid #222", borderRadius: "8px", color: "#f0f0f0", fontFamily: "'Space Mono', monospace", fontSize: "13px", padding: "12px 14px", outline: "none", boxSizing: "border-box" },
  textarea: { width: "100%", background: "#0a0a0a", border: "1px solid #222", borderRadius: "8px", color: "#f0f0f0", fontFamily: "'Space Mono', monospace", fontSize: "13px", padding: "12px 14px", outline: "none", minHeight: "120px", resize: "none", boxSizing: "border-box" },
  select: { width: "100%", background: "#0a0a0a", border: "1px solid #222", borderRadius: "8px", color: "#f0f0f0", fontFamily: "'Space Mono', monospace", fontSize: "13px", padding: "12px 14px", outline: "none" },
  sectionLabel: { fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#ff3c3c", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" },
  phoneWrap: { display: "flex", gap: "8px" },
  countryCode: { width: "90px", background: "#0a0a0a", border: "1px solid #222", borderRadius: "8px", color: "#f0f0f0", fontFamily: "'Space Mono', monospace", fontSize: "13px", padding: "12px 8px", outline: "none" },
  templateGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" },
  templateChip: { background: "#0a0a0a", border: "1px solid #222", borderRadius: "8px", padding: "10px 12px", fontSize: "11px", color: "#666", cursor: "pointer", fontFamily: "'Space Mono', monospace", textAlign: "left" },
  voiceGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" },
  voiceBtn: { background: "#0a0a0a", border: "1px solid #222", borderRadius: "8px", color: "#666", fontFamily: "'Space Mono', monospace", fontSize: "11px", padding: "10px 6px", cursor: "pointer", textAlign: "center" },
  voiceBtnActive: { background: "rgba(255,60,60,0.08)", border: "1px solid #ff3c3c", borderRadius: "8px", color: "#ff3c3c", fontFamily: "'Space Mono', monospace", fontSize: "11px", padding: "10px 6px", cursor: "pointer", textAlign: "center" },
  callBtn: { width: "100%", padding: "18px", background: "linear-gradient(135deg, #ff3c3c, #ff8c00)", border: "none", borderRadius: "12px", color: "white", fontFamily: "'Bebas Neue', sans-serif", fontSize: "24px", letterSpacing: "3px", cursor: "pointer", marginTop: "8px", boxShadow: "0 8px 32px rgba(255,60,60,0.3)" },
  callBtnDisabled: { width: "100%", padding: "18px", background: "#333", border: "none", borderRadius: "12px", color: "#666", fontFamily: "'Bebas Neue', sans-serif", fontSize: "24px", letterSpacing: "3px", cursor: "not-allowed", marginTop: "8px" },
  statusCard: { background: "#111", border: "1px solid #222", borderRadius: "16px", padding: "24px", marginBottom: "16px" },
  statusHeader: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" },
  statusMeta: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "12px" },
  metaItem: { background: "#0a0a0a", border: "1px solid #222", borderRadius: "8px", padding: "10px 12px" },
  metaLabel: { fontSize: "9px", color: "#666", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" },
  metaValue: { fontSize: "13px", color: "#f0f0f0" },
  transcriptBox: { background: "#0a0a0a", border: "1px solid #222", borderRadius: "8px", padding: "14px", marginTop: "12px", maxHeight: "200px", overflowY: "auto", fontSize: "12px", lineHeight: "1.8" },
  endBtn: { width: "100%", padding: "14px", background: "transparent", border: "1px solid #ff3c3c", borderRadius: "10px", color: "#ff3c3c", fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", marginTop: "12px" },
  durationWrap: { display: "flex", alignItems: "center", gap: "12px" },
  footer: { textAlign: "center", fontSize: "10px", color: "#333", letterSpacing: "2px", marginTop: "24px", paddingBottom: "24px" }
};

export default function App() {
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [task, setTask] = useState("");
  const [firstSentence, setFirstSentence] = useState("");
  const [voice, setVoice] = useState("maya");
  const [language, setLanguage] = useState("en");
  const [duration, setDuration] = useState(5);
  const [calling, setCalling] = useState(false);
  const [callId, setCallId] = useState(null);
  const [status, setStatus] = useState(null);
  const [callStatus, setCallStatus] = useState("—");
  const [answeredBy, setAnsweredBy] = useState("—");
  const [callDuration, setCallDuration] = useState("—");
  const [pollCount, setPollCount] = useState(0);
  const [transcript, setTranscript] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");
  const pollingRef = useRef(null);

  function loadTemplate(type) {
    setFirstSentence(templates[type].first);
    setTask(templates[type].task);
  }

  async function startCall() {
    if (!phone || phone.length < 10) return alert("Enter a valid phone number!");
    if (!task) return alert("Enter a prank script!");
    if (!firstSentence) return alert("Enter the first sentence!");

    setCalling(true);
    setStatus("calling");
    setStatusMsg("📞 Initiating call to " + countryCode + phone + "...");
    setTranscript([]);
    setPollCount(0);

    try {
      const res = await fetch("/api/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone_number: countryCode + phone,
          task, model: "enhanced", voice,
          voice_settings: { stability: 0.7, similarity_boost: 0.85, speed: 1.0 },
          language, max_duration: duration,
          wait_for_greeting: true, interruption_threshold: 100,
          temperature: 0.9, record: true, answered_by_enabled: true,
          first_sentence: firstSentence, wait: false
        })
      });
      const data = await res.json();
      if (data.call_id || data.id) {
        const id = data.call_id || data.id;
        setCallId(id);
        startPolling(id);
      } else {
        setStatus("ended");
        setStatusMsg("❌ Failed: " + (data.message || JSON.stringify(data)));
        setCalling(false);
      }
    } catch (err) {
      setStatus("ended");
      setStatusMsg("❌ Error: " + err.message);
      setCalling(false);
    }
  }

  function startPolling(id) {
    let count = 0;
    pollingRef.current = setInterval(async () => {
      count++;
      setPollCount(count);
      try {
        const res = await fetch("/api/status?callId=" + id);
        const data = await res.json();
        const s = data.status || "unknown";
        setCallStatus(s);
        setAnsweredBy(data.answered_by || "—");
        setCallDuration(data.call_length ? Math.round(data.call_length) + "s" : "—");
        if (data.transcripts && data.transcripts.length > 0) setTranscript(data.transcripts);
        if (s === "in-progress") { setStatus("answered"); setStatusMsg("🟢 Call in progress — they picked up!"); }
        else if (s === "completed") { clearInterval(pollingRef.current); setStatus("ended"); setStatusMsg("✅ Call ended!"); setCalling(false); if (data.transcripts) setTranscript(data.transcripts); }
        else if (["no-answer", "failed", "busy"].includes(s)) { clearInterval(pollingRef.current); setStatus("ended"); setStatusMsg("📵 " + s.toUpperCase() + " — Friend did not pick up!"); setCalling(false); }
        else { setStatus("calling"); setStatusMsg("📞 Ringing... (" + s + ")"); }
      } catch (e) { console.error(e); }
      if (count > 60) { clearInterval(pollingRef.current); setStatus("ended"); setStatusMsg("⏱ Monitoring stopped"); setCalling(false); }
    }, 5000);
  }

  async function endCall() {
    if (!callId) return;
    try {
      await fetch("/api/end?callId=" + callId, { method: "POST" });
      clearInterval(pollingRef.current);
      setStatus("ended");
      setStatusMsg("⛔ Call ended by you!");
      setCalling(false);
    } catch (err) { alert("Could not end call: " + err.message); }
  }

  const dotColor = status === "answered" ? "#00ff88" : status === "calling" ? "#ff8c00" : "#666";

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.logo}>PRANKD 💀</div>
          <div style={styles.tagline}>AI Voice Prank Caller</div>
        </div>

        {status && (
          <div style={styles.statusCard}>
            <div style={styles.sectionLabel}>📞 Call Status</div>
            <div style={styles.statusHeader}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: dotColor, flexShrink: 0 }} />
              <div style={{ fontSize: 13 }}>{statusMsg}</div>
            </div>
            <div style={styles.statusMeta}>
              <div style={styles.metaItem}><div style={styles.metaLabel}>Answered By</div><div style={styles.metaValue}>{answeredBy}</div></div>
              <div style={styles.metaItem}><div style={styles.metaLabel}>Duration</div><div style={styles.metaValue}>{callDuration}</div></div>
              <div style={styles.metaItem}><div style={styles.metaLabel}>Status</div><div style={styles.metaValue}>{callStatus}</div></div>
              <div style={styles.metaItem}><div style={styles.metaLabel}>Polls</div><div style={styles.metaValue}>{pollCount}</div></div>
            </div>
            <div style={styles.transcriptBox}>
              {transcript.length === 0 ? <span style={{ color: "#666" }}>Waiting for conversation...</span> :
                transcript.map((t, i) => (
                  <div key={i} style={{ color: t.user === "assistant" ? "#ff8c00" : "#00ff88", marginBottom: 4 }}>
                    <strong>{t.user === "assistant" ? "🤖 AI" : "👤 Friend"}:</strong> {t.text}
                  </div>
                ))
              }
            </div>
            {calling && <button style={styles.endBtn} onClick={endCall}>⛔ End Call Now</button>}
          </div>
        )}

        <div style={styles.card}>
          <div style={styles.sectionLabel}>🎯 Target</div>
          <label style={styles.label}>Phone Number</label>
          <div style={styles.phoneWrap}>
            <select style={styles.countryCode} value={countryCode} onChange={e => setCountryCode(e.target.value)}>
              <option value="+91">🇮🇳 +91</option>
              <option value="+1">🇺🇸 +1</option>
              <option value="+44">🇬🇧 +44</option>
              <option value="+61">🇦🇺 +61</option>
              <option value="+971">🇦🇪 +971</option>
            </select>
            <input style={styles.input} type="tel" placeholder="9XXXXXXXXX" maxLength={10} value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.sectionLabel}>🎭 Prank Script</div>
          <div style={styles.templateGrid}>
            {[["police","👮","Police Case"],["longlost","😭","Long Lost Friend"],["job","💼","Fake Job Offer"],["pizza","🍕","Pizza Gone Wrong"]].map(([k,e,l]) => (
              <button key={k} style={styles.templateChip} onClick={() => loadTemplate(k)}>
                <span style={{ fontSize: 16, display: "block", marginBottom: 4 }}>{e}</span>{l}
              </button>
            ))}
          </div>
          <label style={styles.label}>First Sentence</label>
          <input style={styles.input} type="text" placeholder="Hello, is this [Name]?" value={firstSentence} onChange={e => setFirstSentence(e.target.value)} />
          <label style={styles.label}>Full Prank Script</label>
          <textarea style={styles.textarea} placeholder="Describe the full prank scenario..." value={task} onChange={e => setTask(e.target.value)} />
        </div>

        <div style={styles.card}>
          <div style={styles.sectionLabel}>⚙️ Settings</div>
          <label style={styles.label}>AI Voice</label>
          <div style={styles.voiceGrid}>
            {["maya","ryan","sarah","josh","lily","derek"].map(v => (
              <button key={v} style={v === voice ? styles.voiceBtnActive : styles.voiceBtn} onClick={() => setVoice(v)}>{v}</button>
            ))}
          </div>
          <label style={styles.label}>Max Duration: {duration} min</label>
          <input type="range" min={1} max={20} value={duration} onChange={e => setDuration(Number(e.target.value))} style={{ width: "100%", accentColor: "#ff3c3c" }} />
          <label style={styles.label}>Language</label>
          <select style={styles.select} value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="en">🇺🇸 English</option>
            <option value="hi">🇮🇳 Hindi</option>
            <option value="te">Telugu</option>
            <option value="ta">Tamil</option>
            <option value="es">🇪🇸 Spanish</option>
          </select>
        </div>

        <button style={calling ? styles.callBtnDisabled : styles.callBtn} onClick={startCall} disabled={calling}>
          {calling ? "⏳ CALLING..." : "☎ START PRANK CALL"}
        </button>
        <div style={styles.footer}>PRANKD — USE RESPONSIBLY 💀</div>
      </div>
    </div>
  );
}
