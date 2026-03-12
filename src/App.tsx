import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collection from './components/Collection';
import DesignLab from './components/DesignLab';

export default function App() {
  return (
    <div className="min-h-screen bg-brutal-black text-gallery-white font-body selection:bg-neon-green selection:text-brutal-black">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Collection />
        <DesignLab />
      </main>
      
      <footer className="bg-brutal-black border-t border-white/10 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-plika-purple rounded-sm flex items-center justify-center font-display text-xl text-neon-green transform -rotate-6">
              P
            </div>
            <span className="font-display text-2xl tracking-wider uppercase">PLIKA</span>
          </div>
          <p className="font-body text-sm text-gray-500 uppercase tracking-widest">
            © {new Date().getFullYear()} PLIKA. Kuralları Reddet.
          </p>
        </div>
      </footer>
    </div>
  );
}
