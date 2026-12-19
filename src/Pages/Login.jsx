import { useState } from "react";
import { supabase, isSupabaseConfigured } from "../supabase";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!isSupabaseConfigured || !supabase) {
      setErrorMsg("Supabase belum dikonfigurasi pada environment (.env).");
      return;
    }

    setErrorMsg("");
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();

    if (profile?.role !== "admin") {
      setErrorMsg("Access denied");
      await supabase.auth.signOut();
      setLoading(false);
      return;
    }
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#090A0F] flex items-center justify-center px-4 text-[#F4F4F6]">
      <div className="w-full max-w-md bg-[#11131B] border border-white/15 rounded-2xl p-8 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-[#B4B9C7] hover:text-[#F59E0B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold text-[#F4F4F6]">
            Admin Portal
          </h1>
          <p className="text-[#B4B9C7] text-sm">
            Sign in to manage your portfolio
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs text-[#B4B9C7] uppercase tracking-wider">
              Email
            </label>
            <div className="flex items-center bg-[#090A0F] border border-white/15 rounded-xl overflow-hidden focus-within:border-[#F59E0B] transition-colors">
              <Mail className="w-4 h-4 text-[#8E95A8] ml-4 shrink-0" />
              <input
                type="email"
                placeholder="admin@supernovalabs.studio"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent px-3 py-3 text-[#F4F4F6] placeholder-[#8E95A8] text-sm outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-[#B4B9C7] uppercase tracking-wider">
              Password
            </label>
            <div className="flex items-center bg-[#090A0F] border border-white/15 rounded-xl overflow-hidden focus-within:border-[#F59E0B] transition-colors">
              <Lock className="w-4 h-4 text-[#8E95A8] ml-4 shrink-0" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent px-3 py-3 text-[#F4F4F6] placeholder-[#8E95A8] text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
                className="mr-4 shrink-0 text-[#8E95A8] hover:text-[#F4F4F6] transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-[#F59E0B] hover:bg-[#D97706] rounded-xl font-semibold text-sm text-[#090A0F] flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-[#090A0F]/25 border-t-[#090A0F] rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <LogIn className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
