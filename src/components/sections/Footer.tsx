
export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-[#050507] relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-3xl font-marker text-white tracking-widest">AL HASNEN</span>
          <p className="text-white/20 font-bold uppercase text-[10px] tracking-[0.3em]">Build the Transcendence</p>
        </div>
        
        <div className="flex gap-10">
          <a href="https://www.instagram.com/alhasnen12/" className="text-white/40 hover:text-neon-blue transition-colors font-black text-xs uppercase tracking-widest">Instagram</a>
          <a href="https://www.fiverr.com/al_hasnen" className="text-white/40 hover:text-neon-purple transition-colors font-black text-xs uppercase tracking-widest">Fiverr</a>
          <a href="#" className="text-white/40 hover:text-neon-blue transition-colors font-black text-xs uppercase tracking-widest">Dribbble</a>
        </div>

        <p className="text-white/10 text-xs font-black uppercase tracking-widest">
          © 2026 AL HASNEN • ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
}
