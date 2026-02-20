"use client";

import Image from "next/image";
import {
  FaBroadcastTower,
  FaFacebookF,
  FaInstagram,
  FaPause,
  FaPlay,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";
import { useRadio } from "@/app/providers/RadioProvider";

export default function Header() {
  const { isPlaying, isLoading, error, togglePlay } = useRadio();

  return (
    <header className="w-full">
      {/* Card con logo/social */}
      <div className="container mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 md:p-6 shadow-lg flex flex-col lg:flex-row lg:items-center gap-5">
          <div className="w-36 flex-shrink-0 mx-auto lg:mx-0">
            <Image
              src="/logo1.png"
              alt="Ecuashyri logo"
              width={300}
              height={80}
              className="object-contain rounded"
            />
          </div>

          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold">Ecuashyri</h1>
            <p className="text-sm text-slate-600 mt-1">
              Imagen y sonido tricolor • 103.7 FM Madrid
            </p>
            <div className="flex gap-3 mt-3 text-xl text-slate-700 justify-center lg:justify-start">
              <a
                href="https://tiktok.com/@radioecuashyri"
                aria-label="TikTok"
                className="hover:text-[var(--ecua-blue)]"
              >
                <FaTiktok />
              </a>
              <a
                href="https://www.facebook.com/Ecuadorstereo"
                aria-label="Facebook"
                className="hover:text-[var(--ecua-blue)]"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://instagram.com/ecuashyri"
                aria-label="Instagram"
                className="hover:text-[var(--ecua-blue)]"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/34610660115"
                aria-label="WhatsApp"
                className="hover:text-[var(--ecua-blue)]"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <section className="w-full lg:w-[360px] xl:w-[390px] border border-slate-200 rounded-xl bg-gradient-to-br from-white to-slate-50 p-3.5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <FaBroadcastTower className="text-[var(--ecua-blue)] text-sm" />
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Radio en vivo
                  </p>
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-900 truncate mt-1">
                  Ecuashyri 103.7 FM
                </p>
                <p className="text-xs text-slate-600 truncate">
                  Imagen y sonido tricolor
                </p>
              </div>

              <button
                onClick={() => void togglePlay()}
                disabled={isLoading}
                className="h-11 px-4 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60 flex items-center gap-2"
                aria-label={isPlaying ? "Pausar radio" : "Escuchar radio"}
              >
                {isLoading ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-white/70 border-t-transparent animate-spin" />
                    <span>Cargando</span>
                  </>
                ) : isPlaying ? (
                  <>
                    <FaPause size={12} />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <FaPlay size={11} />
                    <span>Escuchar</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span
                  className={[
                    "h-2.5 w-2.5 rounded-full",
                    isPlaying ? "bg-emerald-500 animate-pulse" : "bg-slate-400",
                  ].join(" ")}
                />
                <span className="text-xs font-medium text-slate-700">
                  {isPlaying ? "Transmitiendo ahora" : "Transmisión en pausa"}
                </span>
              </div>

              <div className="h-8 flex items-end gap-1" aria-hidden>
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={[
                      "w-1 rounded-sm bg-[var(--ecua-blue)]/70",
                      isPlaying ? "animate-pulse" : "opacity-40",
                    ].join(" ")}
                    style={{
                      height: `${10 + bar * 4}px`,
                      animationDelay: `${bar * 120}ms`,
                    }}
                  />
                ))}
              </div>
            </div>

            {error && (
              <p className="mt-2 text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-md px-2 py-1">
                {error}
              </p>
            )}
          </section>
        </div>
      </div>
    </header>
  );
}
