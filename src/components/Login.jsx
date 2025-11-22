import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

function Login({ setUser }) {
  const handleSignIn = () => {
    signInWithPopup(auth, provider)
      .then((result) => setUser(result.user))
      .catch((err) => console.error(err));
  };

  return (
    <div className="login-container">
      <h2>Welcome to Realtime Chat</h2>
      <button onClick={handleSignIn}>Sign in with Google</button>
    </div>
  );
}

export default Login;
