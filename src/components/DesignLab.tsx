import { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion } from 'motion/react';
import { Box, Shirt, Smartphone, Wand2, Loader2, AlertCircle } from 'lucide-react';

const DESIGN_TYPES = [
  {
    id: 'kargo',
    icon: Box,
    label: 'Kargo Paketi',
    basePrompt: 'A shipping box and packaging design for a rebellious youth streetwear brand named PLIKA. Edgy, urban, graffiti style, high contrast. ',
  },
  {
    id: 'kiyafet',
    icon: Shirt,
    label: 'Kıyafet',
    basePrompt: 'A streetwear clothing design (t-shirt, hoodie, or jacket) for a rebellious youth brand named PLIKA. Edgy, urban, rule-breaking style, worn by a cool model. ',
  },
  {
    id: 'sosyal',
    icon: Smartphone,
    label: 'Sosyal Medya',
    basePrompt: 'An Instagram post design for a rebellious youth streetwear brand named PLIKA. Edgy, urban, high contrast, bold typography, striking visuals. ',
  },
  {
    id: 'serbest',
    icon: Wand2,
    label: 'Serbest Tasarım',
    basePrompt: 'A design for a rebellious youth streetwear brand named PLIKA. ',
  },
];

export default function DesignLab() {
  const [selectedType, setSelectedType] = useState(DESIGN_TYPES[0]);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio && window.aistudio.hasSelectedApiKey) {
        const has = await window.aistudio.hasSelectedApiKey();
        setHasKey(has);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      // Assume success to mitigate race condition
      setHasKey(true);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Lütfen bir tasarım fikri yazın.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const fullPrompt = selectedType.basePrompt + prompt;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [{ text: fullPrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: '1:1',
            imageSize: '1K',
          },
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          setGeneratedImage(`data:image/png;base64,${base64EncodeString}`);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        throw new Error('Görsel oluşturulamadı. Lütfen tekrar deneyin.');
      }
    } catch (err: any) {
      console.error('Generation error:', err);
      if (err.message?.includes('Requested entity was not found')) {
        setHasKey(false);
        setError('API anahtarı geçersiz. Lütfen tekrar seçin.');
      } else {
        setError(err.message || 'Bir hata oluştu.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="design-lab" className="py-24 bg-brutal-black min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="font-display text-6xl md:text-8xl text-gallery-white uppercase tracking-tighter leading-none mb-4">
              Tasarım<br />
              <span className="text-plika-purple">Laboratuvarı</span>
            </h2>
            <p className="font-body text-gray-400 max-w-xl text-lg">
              PLIKA'nın ruhunu yansıtan tasarımları yapay zeka gücüyle saniyeler içinde oluştur. 
              Kargo paketinden sosyal medya gönderisine kadar her şeyi tasarla.
            </p>
          </div>
          
          {!hasKey && (
            <button 
              onClick={handleSelectKey}
              className="bg-plika-orange text-brutal-black px-8 py-4 font-display text-xl uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2 rounded-xl"
            >
              <Wand2 size={24} />
              <span>API Anahtarı Seç</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <h3 className="font-display text-2xl uppercase tracking-wider mb-6 text-neon-green">1. Kategori Seç</h3>
              <div className="grid grid-cols-2 gap-4">
                {DESIGN_TYPES.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType.id === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type)}
                      className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${
                        isSelected 
                          ? 'border-neon-green bg-neon-green/10 text-neon-green' 
                          : 'border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      <Icon size={32} className="mb-3" />
                      <span className="font-body font-semibold uppercase text-xs tracking-wider">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <h3 className="font-display text-2xl uppercase tracking-wider mb-6 text-plika-purple">2. Fikrini Yaz</h3>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Örn: Neon yeşili detayları olan, siyah oversize bir hoodie. Üzerinde 'KURALLARI REDDET' yazısı grafiti fontuyla yer alıyor..."
                className="w-full h-40 bg-black/50 border border-white/10 rounded-xl p-4 text-white font-body focus:outline-none focus:border-plika-purple focus:ring-1 focus:ring-plika-purple resize-none"
              />
              
              {error && (
                <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-start gap-3 text-red-200">
                  <AlertCircle size={20} className="shrink-0 mt-0.5" />
                  <p className="font-body text-sm">{error}</p>
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !hasKey}
                className={`w-full mt-6 py-4 font-display text-xl uppercase tracking-wider rounded-xl flex items-center justify-center gap-3 transition-all ${
                  !hasKey 
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    : isGenerating
                      ? 'bg-plika-purple/50 text-white cursor-wait'
                      : 'bg-neon-green text-brutal-black hover:bg-white'
                }`}
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={24} className="animate-spin" />
                    <span>Üretiliyor...</span>
                  </>
                ) : (
                  <>
                    <Wand2 size={24} />
                    <span>Tasarımı Oluştur</span>
                  </>
                )}
              </button>
              
              {!hasKey && (
                <p className="text-center text-sm text-gray-500 mt-4 font-body">
                  Tasarım oluşturmak için önce API anahtarı seçmelisiniz.
                </p>
              )}
            </div>
          </div>

          {/* Result */}
          <div className="lg:col-span-7">
            <div className="bg-white/5 border border-white/10 rounded-3xl h-full min-h-[600px] flex flex-col items-center justify-center p-8 relative overflow-hidden">
              {generatedImage ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full h-full flex flex-col items-center justify-center"
                >
                  <img 
                    src={generatedImage} 
                    alt="Generated Design" 
                    className="max-w-full max-h-[600px] object-contain rounded-xl shadow-2xl shadow-plika-purple/20"
                    referrerPolicy="no-referrer"
                  />
                  <div className="mt-8 flex gap-4">
                    <a 
                      href={generatedImage} 
                      download="plika-design.png"
                      className="px-6 py-2 border border-white/20 rounded-full font-body text-sm uppercase tracking-wider hover:bg-white/10 transition-colors"
                    >
                      İndir
                    </a>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center text-gray-500 flex flex-col items-center">
                  {isGenerating ? (
                    <div className="relative">
                      <div className="w-32 h-32 border-4 border-white/10 border-t-neon-green rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Wand2 size={32} className="text-neon-green animate-pulse" />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="w-24 h-24 border-2 border-dashed border-gray-600 rounded-full flex items-center justify-center mb-6">
                        <Box size={32} className="text-gray-600" />
                      </div>
                      <p className="font-display text-2xl uppercase tracking-wider text-gray-400">
                        Sonuç Burada Görünecek
                      </p>
                      <p className="font-body mt-2 max-w-sm">
                        Kategori seçin, fikrinizi yazın ve yapay zekanın PLIKA için yaratmasını bekleyin.
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
