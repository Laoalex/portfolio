import { useState, useEffect } from "react";
import CadrePhoto from "../components/CadrePhoto";
import photo from "../assets/ma-photo.jpg";
import grille from "../assets/grille.png";

export default function Accueil() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <div id="accueil" className="grid grid-cols-2 place-items-center gap-4 bg-[#0e0b14] px-6 py-20 text-left text-[#b5a8c5] md:px-20">
            <section>
                <h1 className="text-[28px] font-bold leading-none text-[#f5efff]">Bonjour, moi c'est Alex Luong</h1>
            </section>
            <section className="w-full justify-self-end">
                <button onClick={() => setOpen(true)} aria-label="Voir ma grille technique" className="contents cursor-pointer">
                    <CadrePhoto src={photo} alt="Portrait d'Alex Luong" className="ml-auto cursor-pointer" />
                </button>
            </section>

            {open && (
                <div onClick={() => setOpen(false)} role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
                    <div onClick={(e) => e.stopPropagation()} className="relative max-h-full max-w-4xl overflow-auto rounded-2xl border border-[#2a1f3d] bg-[#1a1229] p-2">
                        <button onClick={() => setOpen(false)} aria-label="Fermer" className="absolute right-3 top-3 rounded-full bg-[#110b1d]/80 px-3 py-1 text-[#f5efff] transition hover:text-[#a78bfa]">✕</button>
                        <img src={grille} alt="Ma grille technique" className="h-auto w-full rounded-xl" />
                    </div>
                </div>
            )}
        </div>
    );
}