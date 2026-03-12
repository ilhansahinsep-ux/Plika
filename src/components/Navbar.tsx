import { Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-brutal-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-plika-purple rounded-sm flex items-center justify-center font-display text-2xl text-neon-green transform -rotate-6">
            P
          </div>
          <span className="font-display text-3xl tracking-wider uppercase">PLIKA</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-body text-sm font-semibold tracking-widest uppercase">
          <a href="#" className="hover:text-neon-green transition-colors">Manifesto</a>
          <a href="#design-lab" className="hover:text-neon-green transition-colors">Tasarım Laboratuvarı</a>
          <a href="#" className="hover:text-neon-green transition-colors">Koleksiyon</a>
        </div>

        <button className="bg-neon-green text-brutal-black px-6 py-2 font-display text-lg uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2">
          <Sparkles size={18} />
          <span>Katıl</span>
        </button>
      </div>
    </nav>
  );
}
