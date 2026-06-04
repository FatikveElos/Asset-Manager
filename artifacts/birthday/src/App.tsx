import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Heart } from "lucide-react";

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    // Generate a set of floating hearts
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 15,
      size: 10 + Math.random() * 20,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-[-50px] text-primary/30"
          initial={{ y: 0, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: -1200,
            x: Math.sin(heart.id) * 100,
            opacity: [0, 0.8, 0],
            rotate: 360,
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          style={{ left: `${heart.left}%` }}
        >
          <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const [entered, setEntered] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleEnter = () => {
    setEntered(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
  };

  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="min-h-[100dvh] w-full bg-background relative selection:bg-primary/20">
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_247cd58110.mp3?filename=romantic-acoustic-guitar-122978.mp3"
        loop
        preload="auto"
      />

      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div
            key="splash"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary text-primary-foreground"
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-center px-6"
            >
              <h1 className="text-3xl md:text-5xl font-sans mb-12 tracking-wide font-light">
                Sadece Senin İçin...
              </h1>
              <motion.button
                onClick={handleEnter}
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-background text-primary rounded-full font-serif text-lg overflow-hidden shadow-2xl transition-transform hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0px 0px 0px 0px rgba(255,255,255,0.4)",
                    "0px 0px 0px 15px rgba(255,255,255,0)",
                  ],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                data-testid="button-enter"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Dokun Hazırsan <Heart size={20} className="fill-current" />
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="relative z-10"
          >
            <FloatingHearts />
            
            {/* Hero Section */}
            <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
              <motion.div style={{ y: y1, opacity: opacityFade }} className="z-10">
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="font-script text-6xl md:text-8xl lg:text-9xl text-primary mb-6"
                >
                  İyi ki Doğdun
                </motion.h2>
                <motion.h3 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5, delay: 1.5 }}
                  className="font-serif text-2xl md:text-4xl text-foreground/80 tracking-widest uppercase font-light"
                >
                  Sevgilim
                </motion.h3>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-primary/60"
              >
                <span className="text-sm uppercase tracking-widest mb-2 font-serif">Aşağı Kaydır</span>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="h-10 w-[1px] bg-primary/40"
                />
              </motion.div>
            </section>

            {/* Message Section */}
            <section className="py-24 md:py-32 px-6 max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
              >
                <Heart className="w-8 h-8 mx-auto text-primary/50 mb-8" />
                <p className="font-serif text-xl md:text-2xl leading-relaxed text-foreground/90">
                  Seninle geçen her gün, hayatımın en güzel hediyesi. 
                  Gülüşünle aydınlanan dünyam, varlığınla anlam buluyor. 
                  Bugün senin günün, ama asıl kutlanması gereken, benim hayatıma kattığın o eşsiz güzellik.
                </p>
                <div className="mt-8 h-[1px] w-24 bg-primary/20 mx-auto" />
              </motion.div>
            </section>

            {/* Photo/Memory Section */}
            <section className="py-20 px-6 max-w-5xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[3/4] md:aspect-[16/9]"
              >
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
                <img 
                  src="/couple.png" 
                  alt="A romantic couple" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 bg-gradient-to-t from-black/60 to-transparent z-20">
                  <h3 className="font-script text-4xl md:text-5xl text-white mb-2">Birlikte...</h3>
                  <p className="font-serif text-white/90 text-lg md:text-xl">En güzel anılarımız henüz yaşamadıklarımız.</p>
                </div>
              </motion.div>
            </section>

            {/* Poem Section */}
            <section className="py-24 md:py-32 px-6 bg-primary/5 relative">
              <div className="max-w-2xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1 }}
                  className="space-y-6 font-serif text-lg md:text-xl text-foreground/80 leading-loose italic"
                >
                  <p>"Seni bulmaktan çok aramak isterim,</p>
                  <p>Seni sevmeden önce anlamak isterim,</p>
                  <p>Seni bir yaşam boyu bitirmek değil de,</p>
                  <p>Sana hep yeniden başlamak isterim."</p>
                  <div className="pt-6">
                    <span className="font-script text-3xl text-primary">- Özdemir Asaf</span>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Closing Section */}
            <section className="min-h-[80dvh] flex flex-col items-center justify-center px-6 text-center py-24">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5 }}
                className="max-w-2xl mx-auto"
              >
                <h2 className="font-script text-5xl md:text-7xl text-primary mb-8">Seni Çok Seviyorum</h2>
                <p className="font-serif text-xl md:text-2xl text-foreground/80 mb-12">
                  Yeni yaşın, sana kalbin kadar güzel şeyler getirsin.
                  İyi ki doğdun, iyi ki varsın.
                </p>
                
                <div className="relative inline-block group cursor-pointer" data-testid="closing-heart">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <Heart className="w-16 h-16 text-primary fill-primary" />
                  </motion.div>
                  <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}