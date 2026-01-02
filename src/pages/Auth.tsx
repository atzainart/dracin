import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "@/hooks/useAuth";

export default function Auth() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await signIn(email, password);
        if (error) throw error;
        navigate("/account");
      } else {
        const { error } = await signUp(email, password);
        if (error) throw error;
        // After signup, redirect to account (or show verify message)
        navigate("/account");
      }
    } catch (err: any) {
      alert(err.message || "Auth error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 px-4">
      <div className="max-w-md mx-auto py-20">
        <div className="glass rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4">{mode === "login" ? "Masuk" : "Daftar"}</h2>
          <form onSubmit={submit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="input w-full"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="input w-full"
            />

            <div className="flex items-center justify-between">
              <button className="btn btn-primary" disabled={loading}>
                {mode === "login" ? "Masuk" : "Daftar"}
              </button>
              <button
                type="button"
                className="text-sm text-muted-foreground underline"
                onClick={() => setMode(mode === "login" ? "register" : "login")}
              >
                {mode === "login" ? "Belum punya akun? Daftar" : "Sudah punya akun? Masuk"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
