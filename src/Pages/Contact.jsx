import React, { useState, useEffect } from "react";
import { User, Mail, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import SocialLinks from "../components/SocialLinks";
import Komentar from "../components/Commentar";
import AOS from "aos";
import "aos/dist/aos.css";
import { profile } from "../data/profile";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const text = [
      `Halo ${profile.name} (${profile.studio}),`,
      `Nama: ${formData.name}`,
      `Email: ${formData.email}`,
      `Pesan: ${formData.message}`,
    ].join("\n");

    const waUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSentNotice(true);
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div
      className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-16 lg:py-24 overflow-x-clip scroll-mt-20"
      id="Contact"
    >
      <div className="text-center mb-10 lg:mb-12 px-4">
        <h2
          data-aos="fade-up"
          data-aos-duration="500"
          className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-[#F4F4F6]"
        >
          Hubungi Saya
        </h2>
        <p
          data-aos="fade-up"
          data-aos-duration="600"
          className="text-[#B4B9C7] max-w-2xl mx-auto text-sm sm:text-base mt-3"
        >
          Punya pertanyaan atau rencana proyek? Kirimkan pesan untuk berdiskusi
        </p>
      </div>

      <div className="h-auto flex items-center justify-center">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Panel: Form + Direct Contacts */}
          <div className="lg:col-span-5 bg-[#11131B] rounded-2xl p-5 sm:p-7 lg:p-8 border border-white/10">
            <div className="mb-6 space-y-1.5">
              <h3 className="font-display text-2xl font-medium text-[#F4F4F6]">
                Kirim Pesan
              </h3>
              <p className="text-sm text-[#B4B9C7]">
                Diskusi cepat melalui WhatsApp atau formulir di bawah
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative group">
                <User
                  className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8E95A8] group-focus-within:text-[#F59E0B] transition-colors"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  name="name"
                  placeholder="Nama"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full h-11 pl-10 pr-4 bg-[#090A0F] rounded-lg border border-white/15 placeholder-[#8E95A8] text-sm text-[#F4F4F6] focus:outline-none focus:border-[#F59E0B] transition-colors disabled:opacity-50"
                  required
                />
              </div>

              <div className="relative group">
                <Mail
                  className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8E95A8] group-focus-within:text-[#F59E0B] transition-colors"
                  strokeWidth={1.5}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full h-11 pl-10 pr-4 bg-[#090A0F] rounded-lg border border-white/15 placeholder-[#8E95A8] text-sm text-[#F4F4F6] focus:outline-none focus:border-[#F59E0B] transition-colors disabled:opacity-50"
                  required
                />
              </div>

              <div className="relative group">
                <MessageSquare
                  className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8E95A8] group-focus-within:text-[#F59E0B] transition-colors"
                  strokeWidth={1.5}
                />
                <textarea
                  name="message"
                  placeholder="Ringkasan kebutuhan proyek"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full resize-none py-3 pl-10 pr-4 bg-[#090A0F] rounded-lg border border-white/15 placeholder-[#8E95A8] text-sm text-[#F4F4F6] focus:outline-none focus:border-[#F59E0B] transition-colors h-36 disabled:opacity-50"
                  required
                />
              </div>

              {sentNotice && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>
                    WhatsApp siap dibuka dengan pesan ke {profile.whatsappDisplay}
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-[#F59E0B] hover:bg-[#D97706] text-[#090A0F] rounded-lg font-semibold text-sm transition-[background-color,transform] duration-150 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
                <span>{isSubmitting ? "Mengirim..." : "Kirim via WhatsApp"}</span>
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10">
              <SocialLinks />
            </div>
          </div>

          {/* Right Panel: Guestbook */}
          <div className="lg:col-span-7 min-w-0">
            <Komentar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
