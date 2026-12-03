import { useRef } from "react";
import html from "../assets/html.svg";
import css from "../assets/css.svg";
import js from "../assets/js.svg";
import react from "../assets/react.svg";
import python from "../assets/python.svg";

const SKILLS = [{ img: html, name: "HTML5", desc: "Structure du web" }, 
                { img: css, name: "CSS3", desc: "Styling et layout" }, 
                { img: js, name: "JavaScript", desc: "Programmation interactive" }, 
                { img: react, name: "React", desc: "Framework moderne" }, 
                { img: python, name: "Python", desc: "Programmation polyvalente" }];

export default function Skills() {

    const track = useRef(null);
    const scroll = (dir) => track.current.scrollBy({ left: dir * 344, behavior: "smooth" });
    const arrow = "flex size-12 shrink-0 items-center justify-center rounded-full border border-[#5e3b7e] bg-[#110b1d] text-xl text-[#f5efff] transition-colors hover:bg-[#1d102d] hover:text-[#c997ff]";
    
    return (
        <div id="skills" className="bg-[#0e0b14] px-6 py-20 text-left text-[#b5a8c5] md:px-20">
            <section>
                <h4 className="text-[12px] font-bold leading-none text-[#BDB7B7]">02 - Compétences</h4>
                <h1 className="mt-4 text-[48px] font-bold leading-none text-[#f5efff]">Des outils au service des idées</h1>
                <p className="mt-4 text-[15px] leading-relaxed">Langages, Frameworks et outils</p>
                <div className="mt-8 flex items-center gap-4">
                    <button onClick={() => scroll(-1)} aria-label="Précédent" className={arrow}>←</button>
                    <div ref={track} className="flex flex-1 snap-x snap-mandatory gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {SKILLS.map(({ img, name, desc }) => (
                            <div key={name} className="flex w-80 shrink-0 snap-start items-center gap-6 rounded-xl border border-[#5e3b7e] bg-[#110b1d] p-12">
                                <img src={img} className="size-16" alt={name} />
                                <div>
                                    <div className="font-bold leading-none text-[#f5efff]">{name}</div>
                                    <div className="mt-2 text-[13px] leading-relaxed">{desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={() => scroll(1)} aria-label="Suivant" className={arrow}>→</button>
                </div>
            </section>
        </div>
    );
}