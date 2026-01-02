import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "@/hooks/useAuth";

export default function AdminLogin() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await signIn(email, password);
    if (error) return alert(error.message || "Gagal masuk");
    // naive: redirect to admin dashboard; permission should be handled server-side in production
    navigate("/admin/dashboard");
  };

  return (
    <main className="min-h-screen pt-24 px-4">
      <div className="max-w-md mx-auto py-20">
        <div className="glass rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
          <form onSubmit={submit} className="space-y-4">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="input w-full" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" className="input w-full" />
            <div className="flex justify-end">
              <button className="btn btn-primary">Masuk</button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
