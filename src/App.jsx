import { useEffect, useState } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import Login from "./components/Login.jsx";
import ChatRoom from "./components/ChatRoom.jsx";
import "./styles.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="app-container">
      {user ? <ChatRoom user={user} /> : <Login setUser={setUser} />}
    </div>
  );
}

export default App;
