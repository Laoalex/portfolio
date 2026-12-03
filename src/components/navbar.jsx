const LINKS = [
  { id: "accueil", label: "Accueil" },
  { id: "about", label: "À propos" },
  { id: "skills", label: "Compétences" },
  { id: "project", label: "Projets" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="relative w-full border-b border-[#3c2458] bg-[rgba(9,6,15,0.98)] font-['Inter',sans-serif]">
      <nav aria-label="Navigation principale"className="mx-auto flex min-h-24 max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-4 md:px-20">
        <a href="#accueil" className="flex items-baseline" aria-label="prénom, portfolio">
          <span className="text-[28px] font-bold leading-none text-[#f5efff]">Luong Alex</span>
          <span className="text-[28px] font-bold leading-none text-[#c997ff]">.</span>
          <span className="ml-3 text-[10px] font-medium tracking-wider text-[#b5a8c5]">PORTFOLIO</span>
        </a>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
          <ul className="flex flex-wrap items-center gap-2">
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex h-[50px] items-center rounded-lg px-4 text-sm font-medium text-[#b5a8c5] transition-colors hover:bg-[#1d102d] hover:text-[#c997ff]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <span className="ml-4 hidden whitespace-pre text-xs font-medium text-[#c997ff] xl:ml-20 xl:block">●  Faisons équipe</span>
        </div>
      </nav>
    </header>
  );
}