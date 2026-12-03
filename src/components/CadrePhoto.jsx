export default function CadrePhoto( 
    { 
        src, 
        alt = "Portrait", 
        className = "" 
    }) 
        {
    return (
        <div className={`relative w-full max-w-[412px] ${className}`}>
            <div className="relative aspect-[412/500] w-full rounded-[24px] border border-[#b89bd4] drop-shadow-[0_0_24px_rgba(143,61,245,0.35)]">
                <div className="absolute inset-[11px] overflow-hidden rounded-2xl border border-[#a46ddd]" style={{ backgroundImage: "linear-gradient(152deg, #351550 0%, #140b24 52%, #3f1751 87%)" }}>
                    {src ? <img src={src} alt={alt} className="h-full w-full object-cover" /> : (
                        <>
                            <div aria-hidden="true" className="absolute inset-x-0 bottom-[52px] top-[169px]" style={{ backgroundImage: "repeating-linear-gradient(to bottom, rgba(186,104,239,0.1) 0 1px, transparent 1px 17px)" }} />
                            <div className="relative flex h-full flex-col justify-between p-6 text-left">
                                <p className="text-[10px] font-medium text-[#c997ff]">01 / LE VISAGE DERRIÈRE LES IDÉES</p>
                                <p className="text-[89px] font-bold leading-none text-[#c997ff] [text-shadow:0_0_24px_rgba(212,119,255,0.6)]">VOUS.</p>
                                <div>
                                    <p className="text-[23px] font-medium text-[#f5efff]">Votre photo ici</p>
                                    <p className="mt-2 max-w-[330px] text-xs text-[#b5a8c5]">Un portrait, et cette page devient la vôtre.</p>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
            <div className="absolute -bottom-[26px] -right-3 w-[256px] rounded-[10px] bg-gradient-to-r from-[#c59aff] to-[#eb9bee] px-5 py-[10px] text-left shadow-[0_0_26px_rgba(172,85,255,0.3)] sm:-right-7">
                <p className="text-[13px] font-semibold leading-[1.45] text-[#09060f] text-center">2026-2027</p>
            </div>
        </div>
    );
}