import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export default function AdminDashboard() {
  const [title, setTitle] = useState("");
  const [bookId, setBookId] = useState("");
  const [payload, setPayload] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = { book_id: bookId || undefined, title, payload: payload || undefined };
      const { error } = await supabase.from("uploads").insert([data]);
      if (error) throw error;
      alert("Upload metadata berhasil (pending processing)");
      setTitle("");
      setBookId("");
      setPayload("");
    } catch (err: any) {
      alert(err.message || "Gagal upload");
    }
  };

  return (
    <main className="min-h-screen pt-24 px-4">
      <div className="max-w-3xl mx-auto py-12">
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>
          <form onSubmit={submit} className="space-y-4">
            <input value={bookId} onChange={(e) => setBookId(e.target.value)} placeholder="bookId" className="input w-full" />
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="input w-full" />
            <textarea value={payload} onChange={(e) => setPayload(e.target.value)} placeholder="Payload (JSON)" className="input w-full h-40" />
            <div className="flex justify-end">
              <button className="btn btn-primary">Upload</button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
