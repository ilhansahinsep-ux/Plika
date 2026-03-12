import { motion } from 'motion/react';

const COLLECTION_ITEMS = [
  {
    id: 1,
    title: 'NEON REBEL HOODIE',
    category: 'Giyim',
    image: 'https://picsum.photos/seed/hoodie-neon/600/800?blur=1',
  },
  {
    id: 2,
    title: 'VOID CARGO PANTS',
    category: 'Giyim',
    image: 'https://picsum.photos/seed/cargo-pants/600/800?blur=1',
  },
  {
    id: 3,
    title: 'PLIKA DROP #1 BOX',
    category: 'Kargo Paketi',
    image: 'https://picsum.photos/seed/shipping-box/600/800?blur=1',
  },
  {
    id: 4,
    title: 'STREET MANIFESTO TEE',
    category: 'Giyim',
    image: 'https://picsum.photos/seed/street-tee/600/800?blur=1',
  }
];

export default function Collection() {
  return (
    <section className="py-24 bg-brutal-black border-b border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <h2 className="font-display text-5xl md:text-7xl text-gallery-white uppercase tracking-tighter">
            İlk <span className="text-neon-green">Koleksiyon</span>
          </h2>
          <a href="#" className="hidden md:block font-body text-sm font-bold uppercase tracking-widest hover:text-neon-green transition-colors">
            Tümünü Gör &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COLLECTION_ITEMS.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-4 bg-white/5">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brutal-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <button className="w-full bg-neon-green text-brutal-black py-3 font-display uppercase tracking-wider rounded-lg hover:bg-white transition-colors">
                    İncele
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-xl uppercase tracking-wide">{item.title}</h3>
                  <p className="font-body text-sm text-gray-400 uppercase tracking-widest mt-1">{item.category}</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-neon-green group-hover:text-neon-green transition-colors">
                  +
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
