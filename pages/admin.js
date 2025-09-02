import { useState } from "react";
import { useRouter } from "next/router";
import { getPassword } from "../lib/firebase";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    const correctPassword = await getPassword();
    if (password === correctPassword) {
      router.push("/dashboard");
    } else {
      setError("❌ الباسورد غلط");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🔑 تسجيل الدخول</h1>
      <form onSubmit={handleLogin}>
        <input
          type="password"
          placeholder="ادخل الباسورد"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "10px", margin: "10px" }}
        />
        <button type="submit">دخول</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
