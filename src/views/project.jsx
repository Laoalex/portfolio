import Roymerlin from "../assets/roymerlin.png";
import GeoGamer from "../assets/geogamer.png";
import MBT from "../assets/mbt.png";

const projects = [
    { title: "Site Vitrine", description: "Mon site en groupe développé avec React pour développer la présence en ligne d'une entreprise", image: Roymerlin, github: "https://github.com/Laoalex/portfolio", tags: ["React"] },
    { title: "Multi blind test", description: "Application mobile fait en groupe de 3 en stage d'un multi blind test", image: MBT, github: "https://github.com/ChambonBrice/MultiBlindTest", tags: ["JavaScript", "API", "React", "Python"] },
    { title: "GeoGamer", description: "Jeu de guessing développé en groupe ou le but est de deviner le nom du jeu que l'on voit affiché.", image: GeoGamer, github: "https://github.com/ChambonBrice/GeoGamer", tags: ["JavaScript", "API", "React", "Python"] },
];

export default function Project() {
    return (
        <div id="project" className="bg-[#110b1d] px-6 py-20 text-left text-[#b5a8c5] md:px-20">
            <section>
                <h2 className="text-[28px] font-bold leading-none text-[#f5efff]">Mes projets</h2>
                <p className="mt-4 text-sm leading-relaxed">
                    Découvrez une sélection de mes projets récents, allant du développement web à la création d'applications interactives. Chaque projet reflète mon engagement envers l'innovation, la qualité et l'expérience utilisateur.
                </p>
                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map(({ title, description, image, github, tags }) => (
                        <article key={title} className="group flex flex-col overflow-hidden rounded-2xl border border-[#2a1f3d] bg-[#1a1229] transition hover:-translate-y-1 hover:border-[#8b5cf6]">
                            <img src={image} alt={`Aperçu de ${title}`} loading="lazy" className="aspect-video w-full object-contain transition duration-500 group-hover:scale-105" />
                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="text-xl font-semibold text-[#f5efff]">{title}</h3>
                                <p className="mt-2 flex-1 text-sm leading-relaxed">{description}</p>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {tags.map((tag) => <li key={tag} className="rounded-full bg-[#2a1f3d] px-3 py-1 text-xs text-[#d8c8f0]">{tag}</li>)}
                                </ul>
                                <a href={github} target="_blank" rel="noopener noreferrer" className="mt-6 text-sm font-medium text-[#a78bfa] transition hover:text-[#f5efff]">
                                    Voir sur GitHub <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}