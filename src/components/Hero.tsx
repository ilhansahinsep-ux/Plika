import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col justify-center items-center overflow-hidden border-b-2 border-white/10">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-plika-purple rounded-full mix-blend-screen filter blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-green rounded-full mix-blend-screen filter blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 z-10 flex flex-col items-center text-center">
        <motion.h1 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-display text-[15vw] leading-[0.8] tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-500 mb-8"
        >
          PLIKA
        </motion.h1>
        
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-3xl bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-3xl"
        >
          <h2 className="font-display text-3xl md:text-5xl mb-6 text-neon-green uppercase tracking-wide">Misyonumuz</h2>
          <p className="font-body text-lg md:text-2xl leading-relaxed text-gray-300 font-medium">
            PLIKA, kuralları reddeden gençler için stilin kalıplarını paramparça ediyor. 
            Bizim için moda bir etiket değil - <span className="text-white font-bold">ifade özgürlüğünün en güçlü silahı</span>. 
            Sokakta, okulda, sosyal medyada... Her yerde kimliğini savun, tarzınla konuş!
          </p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-0 w-full bg-neon-green text-brutal-black py-3 overflow-hidden border-y-2 border-brutal-black">
        <div className="marquee-track font-display text-2xl uppercase tracking-widest">
          <span className="mx-4">KURALLARI REDDET</span> •
          <span className="mx-4">KİMLİĞİNİ SAVUN</span> •
          <span className="mx-4">TARZINLA KONUŞ</span> •
          <span className="mx-4">KALIPLARI PARAMPARÇA ET</span> •
          <span className="mx-4">KURALLARI REDDET</span> •
          <span className="mx-4">KİMLİĞİNİ SAVUN</span> •
          <span className="mx-4">TARZINLA KONUŞ</span> •
          <span className="mx-4">KALIPLARI PARAMPARÇA ET</span> •
          <span className="mx-4">KURALLARI REDDET</span> •
          <span className="mx-4">KİMLİĞİNİ SAVUN</span> •
          <span className="mx-4">TARZINLA KONUŞ</span> •
          <span className="mx-4">KALIPLARI PARAMPARÇA ET</span> •
        </div>
      </div>
    </section>
  );
}
