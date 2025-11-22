import { useEffect, useState, useRef } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";
import { signOut } from "firebase/auth";

function ChatRoom({ user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Load messages
  useEffect(() => {
    const messagesRef = collection(db, "messages");

    const unsubscribe = onSnapshot(messagesRef, (snapshot) => {
      const msgs = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => (a.timestamp?.seconds || 0) - (b.timestamp?.seconds || 0));

      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  const sendMessage = async () => {
    if (input.trim() === "") return;

    await addDoc(collection(db, "messages"), {
      text: input,
      user: user.displayName,
      photo: user.photoURL,
      timestamp: serverTimestamp(),
    });

    setInput("");
  };

  return (
    <div className="chat-container">
      <button className="logout" onClick={() => signOut(auth)}>
        Logout
      </button>

      <div className="messages-box">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <img src={msg.photo} alt="user" />
            <div>
              <strong>{msg.user}</strong>: {msg.text}
              <div className="timestamp">
                {msg.timestamp?.toDate
                  ? msg.timestamp.toDate().toLocaleString()
                  : ""}
              </div>
            </div>
          </div>
        ))}

        <div ref={messagesEndRef}></div>
      </div>

      <div className="send-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatRoom;

