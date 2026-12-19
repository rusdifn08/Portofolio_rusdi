import React from "react";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#090A0F] flex items-center justify-center px-4 text-[#F4F4F6]">
      <div className="text-center max-w-md mx-auto">
        <h1 className="font-display text-8xl font-bold text-[#F59E0B] mb-4 tabular-nums">
          404
        </h1>
        <h2 className="font-display text-2xl font-semibold mb-3">
          Halaman Tidak Ditemukan
        </h2>
        <p className="text-[#B4B9C7] mb-8">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="flex justify-center gap-4">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#11131B] border border-white/15 hover:border-amber-400/50 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>
          <a
            href="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#090A0F] font-semibold transition-colors text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Beranda</span>
          </a>
        </div>
      </div>
    </div>
  );
}
