const stats = [
    { value: "2ème année", label: "en BTS SIO" },
    { value: "GitHub", label: "Laoalex", href: "https://github.com/Laoalex" },
    { value: "LinkedIn", label: "Alex Luong", href: "https://www.linkedin.com/in/alex-luong-089b6036b/" },
];

export default function About() {
    return (
        <div id="about" className="bg-[#110b1d] px-6 py-20 text-left text-[#b5a8c5] md:px-20">
            <section>
                <h2 className="text-[28px] font-bold leading-none text-[#f5efff]">À propos de moi</h2>
                <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
                    <div>
                        <p className="text-sm leading-relaxed">
                            Je suis un développeur passionné par la création d'expériences web interactives et performantes. Avec une solide formation en informatique et plusieurs projets à mon actif, je m'efforce de transformer des idées en solutions numériques concrètes.
                        </p>
                        <div className="mt-6 grid grid-cols-3 gap-4">
                            {stats.map(({ value, label, href }) => {
                                const Tag = href ? "a" : "div";
                                return (
                                    <Tag key={label} {...(href && { href, target: "_blank", rel: "noopener noreferrer" })} className="rounded-xl border border-[#2a1f3d] bg-[#1a1229] p-4 text-center transition hover:border-[#8b5cf6]">
                                        <p className="text-lg font-bold text-[#a78bfa]">{value}{href && " ↗"}</p>
                                        <p className="mt-1 text-xs">{label}</p>
                                    </Tag>
                                );
                            })}
                        </div>
                    </div>
                    <pre className="overflow-x-auto rounded-2xl border border-[#2a1f3d] bg-[#0d0817] p-6 text-sm leading-relaxed">
                        <code>
                            <span className="text-[#a78bfa]">const</span> <span className="text-[#f5efff]">alex</span> = {"{"}{"\n"}
                            {"  "}role: <span className="text-[#86efac]">"Développeur web"</span>,{"\n"}
                            {"  "}stack: <span className="text-[#86efac]">["React", "Python", "Tailwind"]</span>,{"\n"}
                            {"  "}hobbies: <span className="text-[#86efac]">["Jeux vidéo", "Cuisine", "Sport"]</span>,{"\n"}
                            {"  "}enCours: <span className="text-[#86efac]">"Apprendre en construisant"</span>{"\n"}
                            {"}"};
                        </code>
                    </pre>
                </div>
            </section>
        </div>
    );
}