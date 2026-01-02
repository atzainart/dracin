import { useEffect, useState } from "react";
import useAuth from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";

export default function Account() {
  const { user, signOut } = useAuth();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [resumeList, setResumeList] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    async function load() {
      const { data: favs } = await supabase
        .from("favorites")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      setFavorites(favs ?? []);

      const { data: resumes } = await supabase
        .from("resume")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      setResumeList(resumes ?? []);
    }

    load();
  }, [user]);

  const removeFavorite = async (id: string) => {
    await supabase.from("favorites").delete().eq("id", id);
    setFavorites((s) => s.filter((f) => f.id !== id));
  };

  if (!user) {
    return (
      <main className="min-h-screen pt-24 px-4">
        <div className="max-w-md mx-auto py-20 text-center">
          <p className="mb-4">Kamu belum masuk.</p>
          <Link to="/auth" className="btn btn-primary">Masuk / Daftar</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 px-4">
      <div className="max-w-4xl mx-auto py-12 space-y-6">
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Akun Pribadi</h2>
              <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
            </div>
            <div>
              <button className="btn" onClick={() => signOut()}>Keluar</button>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <h3 className="font-bold mb-3">Favorit</h3>
          {favorites.length === 0 && <p className="text-muted-foreground">Belum ada favorit.</p>}
          <div className="grid grid-cols-2 gap-3">
            {favorites.map((f) => (
              <div key={f.id} className="p-3 bg-muted rounded-lg flex items-center justify-between">
                <div>
                  <div className="font-medium">{f.title || f.book_id}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Link to={`/detail/${f.book_id}`} className="text-sm text-primary">Lihat</Link>
                  <button className="text-sm text-destructive" onClick={() => removeFavorite(f.id)}>Hapus</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <h3 className="font-bold mb-3">Lanjut Terakhir</h3>
          {resumeList.length === 0 && <p className="text-muted-foreground">Belum menonton apa pun.</p>}
          <div className="grid grid-cols-2 gap-3">
            {resumeList.map((r) => (
              <div key={r.id} className="p-3 bg-muted rounded-lg">
                <div className="font-medium">{r.book_id}</div>
                <div className="text-sm text-muted-foreground">Episode {r.episode_index + 1} • {Math.floor((r.position || 0) / 60)}m</div>
                <Link to={`/watch/${r.book_id}?ep=${r.episode_index}`} className="text-sm text-primary mt-2 inline-block">Lanjutkan</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
