import { useState, useRef, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { sender: "user", text: message };
    setChat((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      const botMsg = { sender: "bot", text: data.reply };
      setChat((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      setChat((prev) => [
        ...prev,
        { sender: "bot", text: "Server error. Try again." },
      ]);
    }

    setMessage("");
    setLoading(false);
  };

  return (
    <div style={styles.app}>
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>🤖 AI Bot</h2>
      </div>

      <div style={styles.main}>
        <div style={styles.chatArea}>
          {chat.length === 0 && (
            <h2 style={styles.welcome}>Ask me anything...</h2>
          )}

          {chat.map((msg, index) => (
            <div
              key={index}
              style={{
                ...styles.messageRow,
                justifyContent:
                  msg.sender === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  ...styles.message,
                  background:
                    msg.sender === "user" ? "#2563eb" : "#374151",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && <div style={styles.typing}>AI is typing...</div>}

          <div ref={chatEndRef} />
        </div>

        <div style={styles.inputBox}>
          <input
            style={styles.input}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button style={styles.button} onClick={sendMessage}>
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    height: "100vh",
    background: "#111827",
    color: "white",
    fontFamily: "sans-serif",
  },
  sidebar: {
    width: "220px",
    background: "#1f2937",
    padding: "20px",
  },
  logo: {
    margin: 0,
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  chatArea: {
    flex: 1,
    padding: "20px",
    overflowY: "auto",
  },
  welcome: {
    textAlign: "center",
    marginTop: "40px",
    color: "#9ca3af",
  },
  messageRow: {
    display: "flex",
    marginBottom: "10px",
  },
  message: {
    padding: "10px 15px",
    borderRadius: "10px",
    maxWidth: "60%",
  },
  typing: {
    fontStyle: "italic",
    color: "#9ca3af",
  },
  inputBox: {
    display: "flex",
    padding: "15px",
    borderTop: "1px solid #374151",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    background: "#1f2937",
    color: "white",
  },
  button: {
    marginLeft: "10px",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },
};

export default App;