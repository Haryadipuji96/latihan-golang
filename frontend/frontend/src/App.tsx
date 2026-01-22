import { useState } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [hash, setHash] = useState("");
  const [result, setResult] = useState("");

  const encrypt = async () => {
    const res = await fetch("http://localhost:8080/hash", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    const data = await res.json();
    setHash(data.hash);
  };

  const login = async () => {
    const res = await fetch("http://localhost:8080/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, hash }),
    });

    const data = await res.json();
    setResult(data.match ? "Login Berhasil ✅" : "Login Gagal ❌");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login Test</h2>

        <input
          type="password"
          placeholder="Masukkan Password"
          style={styles.input}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.primaryBtn} onClick={encrypt}>
          Encrypt Password
        </button>

        {hash && (
          <div style={styles.hashBox}>
            <small>Hashed Password</small>
            <p style={styles.hashText}>{hash}</p>
          </div>
        )}

        <button style={styles.secondaryBtn} onClick={login}>
          Login
        </button>

        {result && (
          <h3
            style={{
              marginTop: 15,
              color: result.includes("Berhasil") ? "green" : "red",
            }}
          >
            {result}
          </h3>
        )}
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
  },
  card: {
    background: '#fff',
    padding: 20,
    width: 400,
    borderRadius: 6,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  title: {
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    border: "1px solid #ccc",
    fontSize: 14,
  },
  primaryBtn: {
    width: "100%",
    padding: 10,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    marginBottom: 10,
  },
  secondaryBtn: {
    width: "100%",
    padding: 10,
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  hashBox: {
    background: "#f1f5f9",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    fontSize: 12,
    wordBreak: "break-all",
  },
  hashText: {
    marginTop: 5,
  },
};

export default App;
