import CadrePhoto from "../components/CadrePhoto";
import photo from "../assets/ma-photo.jpg";
export default function Accueil() {
    return (
        <div id="accueil" className="grid grid-cols-2 place-items-center gap-4 bg-[#0e0b14] px-6 py-20 text-left text-[#b5a8c5] md:px-20">
            <section>
                <h1 className="text-[28px] font-bold leading-none text-[#f5efff]">Bonjour, moi c'est Alex Luong</h1>
            </section>
            <section className="w-full justify-self-end">
                <CadrePhoto src={photo} alt="Portrait d'Alex Luong" className="ml-auto" />
            </section>
        </div>
    );
}