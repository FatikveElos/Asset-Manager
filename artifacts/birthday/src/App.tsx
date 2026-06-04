import { useState, useRef, useEffect } from "react";
import photo1 from "@assets/WhatsApp_Image_2026-06-04_at_14.06.44_1780571340285.jpeg";
import photo2 from "@assets/WhatsApp_Image_2026-06-04_at_14.07.06_(1)_1780571408641.jpeg";
import photo3 from "@assets/WhatsApp_Image_2026-06-04_at_14.07.44_(1)_1780571478949.jpeg";
import photo4 from "@assets/WhatsApp_Image_2026-06-04_at_14.08.10_(2)_1780571573661.jpeg";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Heart, Music, VolumeX, PenTool } from "lucide-react";

const YOUTUBE_VIDEO_ID = "Nq4fzLfNhzE";

const STITCH_NORMAL = "https://media.giphy.com/media/H6MBdnD0gfvuA/giphy.gif";
const STITCH_HAPPY  = "https://media.giphy.com/media/3oEjHGr1Fhz0oyXDtS/giphy.gif";
const STITCH_SAD    = "https://media.giphy.com/media/RrVzUOXldFe8M/giphy.gif";

const QUESTIONS = [
  "Beni seviyor musun?",
  "Mutlu musun benimle?",
  "Benim olur musun?",
];

const LoveQuiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [hayirPos, setHayirPos] = useState({ x: 0, y: 0 });
  const [stitchMood, setStitchMood] = useState<"normal" | "happy" | "sad">("normal");
  const [allDone, setAllDone] = useState(false);

  const evetScale = 1 + noCount * 0.18;

  const moveHayir = () => {
    const x = (Math.random() > 0.5 ? 1 : -1) * (80 + Math.random() * 120);
    const y = (Math.random() > 0.5 ? 1 : -1) * (40 + Math.random() * 80);
    setHayirPos({ x, y });
    setStitchMood("sad");
    setNoCount((p) => p + 1);
  };

  const handleEvet = () => {
    setStitchMood("happy");
    setNoCount(0);
    setHayirPos({ x: 0, y: 0 });
    if (currentQ < QUESTIONS.length - 1) {
      setTimeout(() => { setCurrentQ((p) => p + 1); setStitchMood("normal"); }, 2000);
    } else {
      setAllDone(true);
    }
  };

  const stitchSrc = stitchMood === "happy" ? STITCH_HAPPY : stitchMood === "sad" ? STITCH_SAD : STITCH_NORMAL;

  return (
    <section className="py-24 px-4 w-full flex justify-center" data-testid="love-quiz">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[390px] text-center"
      >
        <h2 className="font-script text-4xl text-primary mb-2">Bir Sorum Var...</h2>
        <div className="h-[1px] w-20 bg-primary/20 mx-auto mb-10" />

        {/* Stitch */}
        <motion.div
          className="relative w-36 h-36 mx-auto mb-8"
          animate={stitchMood === "sad"
            ? { rotate: [-8, 8, -8], y: [0, -4, 0] }
            : stitchMood === "happy"
            ? { scale: [1, 1.15, 1], y: [0, -10, 0] }
            : { y: [0, -6, 0] }
          }
          transition={{ repeat: Infinity, duration: stitchMood === "happy" ? 0.6 : 2, ease: "easeInOut" }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={stitchSrc}
              src={stitchSrc}
              alt="Stitch"
              className="w-full h-full object-contain drop-shadow-xl"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.35 }}
            />
          </AnimatePresence>

          {/* Reaction bubbles */}
          <AnimatePresence>
            {stitchMood === "happy" && (
              <motion.div
                key="happy-bubble"
                initial={{ opacity: 0, scale: 0, y: 0 }}
                animate={{ opacity: 1, scale: 1, y: -20 }}
                exit={{ opacity: 0, scale: 0 }}
                className="absolute -top-6 -right-2 bg-primary text-white text-xs font-serif px-2 py-1 rounded-full shadow"
              >
                Yeeey! 💜
              </motion.div>
            )}
            {stitchMood === "sad" && (
              <motion.div
                key="sad-bubble"
                initial={{ opacity: 0, scale: 0, y: 0 }}
                animate={{ opacity: 1, scale: 1, y: -20 }}
                exit={{ opacity: 0, scale: 0 }}
                className="absolute -top-6 -right-2 bg-secondary text-foreground/80 text-xs font-serif px-2 py-1 rounded-full shadow"
              >
                Neden? 😢
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {!allDone ? (
          <>
            <AnimatePresence mode="wait">
              <motion.p
                key={currentQ}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="font-serif text-2xl text-foreground/85 mb-10"
              >
                {QUESTIONS[currentQ]}
              </motion.p>
            </AnimatePresence>

            {/* Button area — tall enough for Hayır to bounce around */}
            <div className="relative h-40 flex items-center justify-center">
              {/* Evet grows */}
              <motion.button
                onClick={handleEvet}
                animate={{ scale: evetScale }}
                whileTap={{ scale: evetScale * 0.94 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="absolute bg-primary text-white font-serif shadow-lg rounded-full"
                style={{ padding: "0.75rem 1.75rem", fontSize: `${Math.min(1 + noCount * 0.06, 1.6)}rem` }}
                data-testid="button-evet"
              >
                Evet 💜
              </motion.button>

              {/* Hayır runs away */}
              <motion.button
                onHoverStart={moveHayir}
                onTouchStart={moveHayir}
                onClick={moveHayir}
                animate={{ x: hayirPos.x, y: hayirPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute bg-secondary/80 text-foreground/70 font-serif text-base px-5 py-3 rounded-full shadow"
                data-testid="button-hayir"
              >
                Hayır
              </motion.button>
            </div>

            <AnimatePresence>
              {noCount > 2 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-primary/60 font-serif italic mt-2"
                >
                  {noCount > 6
                    ? "Yakalamaya çalışıyorsun değil mi? 😏"
                    : "Hayır diyemezsin buna..."}
                </motion.p>
              )}
            </AnimatePresence>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="space-y-5 pt-2"
          >
            <h3 className="font-script text-6xl text-primary">Biliyordum!</h3>
            <p className="font-serif text-xl text-foreground/75">Seninle her şey daha güzel 💜</p>
            <motion.div
              animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-4xl"
            >
              💜
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

const FloatingParticles = () => {
  const [particles, setParticles] = useState<{ id: number; type: string; left: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    const types = ['heart', 'star', 'dot'];
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      type: types[Math.floor(Math.random() * types.length)],
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 15 + Math.random() * 20,
      size: Math.random() > 0.5 ? 12 + Math.random() * 12 : 6 + Math.random() * 6,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bottom-[-50px] text-primary/30"
          initial={{ y: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: -1500,
            x: Math.sin(p.id) * 100,
            opacity: [0, 0.6, 0],
            rotate: p.type === 'dot' ? 0 : 360,
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
          style={{ left: `${p.left}%`, zIndex: p.id % 3 }}
        >
          {p.type === 'heart' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.type === 'star' && <span style={{ fontSize: p.size }}>✦</span>}
          {p.type === 'dot' && <span style={{ fontSize: p.size }}>•</span>}
        </motion.div>
      ))}
    </div>
  );
};

const PhotoCard = ({
  src,
  caption,
  index,
  contain,
}: {
  src: string;
  caption: string;
  index: number;
  contain?: boolean;
}) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, rotateY: index % 2 === 0 ? -15 : 15, scale: 0.9 }}
    whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1, type: "spring", bounce: 0.3 }}
    className="relative bg-white rounded-3xl p-4 shadow-xl mb-12 w-full max-w-sm mx-auto"
    style={{ perspective: "1000px" }}
  >
    <div className={`relative overflow-hidden rounded-2xl bg-secondary/20 ${contain ? "h-[60dvh]" : "aspect-[4/5]"}`}>
      <img
        src={src}
        alt={caption}
        className={`w-full h-full ${contain ? "object-contain" : "object-cover object-center"}`}
      />
    </div>
    <div className="pt-5 pb-2 text-center">
      <p className="font-script text-primary text-3xl">{caption}</p>
    </div>
  </motion.div>
);

export default function App() {
  const [entered, setEntered] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(true);
  const [exploded, setExploded] = useState(false);
  const ytRef = useRef<HTMLIFrameElement | null>(null);

  const handleEnter = () => {
    setEntered(true);
  };

  const toggleMusic = () => {
    if (!ytRef.current) return;
    const msg = musicPlaying
      ? '{"event":"command","func":"pauseVideo","args":""}'
      : '{"event":"command","func":"playVideo","args":""}';
    ytRef.current.contentWindow?.postMessage(msg, "*");
    setMusicPlaying((p) => !p);
  };

  const titleText = "İyi ki Doğdun".split("");
  
  const poemLines = [
    '"Seni bulmaktan çok aramak isterim,',
    'Seni sevmeden önce anlamak isterim,',
    'Seni bir yaşam boyu bitirmek değil de,',
    'Sana hep yeniden başlamak isterim."'
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-background relative selection:bg-primary/20 overflow-x-hidden">
      {entered && (
        <iframe
          ref={ytRef}
          src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&enablejsapi=1&controls=0&fs=0&rel=0&modestbranding=1`}
          allow="autoplay"
          className="absolute w-0 h-0 opacity-0 pointer-events-none"
          title="background-music"
        />
      )}
      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div
            key="splash"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary text-primary-foreground overflow-hidden"
            exit={{ 
              opacity: 0, 
              scale: 2, 
              filter: "blur(20px)",
              transition: { duration: 1.5, ease: "easeInOut" } 
            }}
          >
            {/* Cascading sparkles */}
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                  key={`splash-sparkle-${i}`}
                  className="absolute text-white"
                  initial={{ y: "110dvh", opacity: 0 }}
                  animate={{ 
                    y: "-10dvh", 
                    opacity: [0, 0.8, 0],
                    x: Math.sin(i) * 50
                  }}
                  transition={{ 
                    duration: 3 + Math.random() * 5, 
                    repeat: Infinity, 
                    delay: Math.random() * 5 
                  }}
                  style={{ left: `${Math.random() * 100}%` }}
                >
                  {Math.random() > 0.5 ? "✦" : "•"}
                </motion.div>
              ))}
            </div>

            <motion.div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="w-64 h-64 bg-white/20 rounded-full blur-3xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="text-center px-6 z-10 w-full max-w-[390px]"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="mb-8"
              >
                <Heart className="w-16 h-16 mx-auto fill-white text-white drop-shadow-2xl" />
              </motion.div>
              <h1 className="text-4xl font-sans mb-4 tracking-wide font-light drop-shadow-md">
                Sadece Senin İçin...
              </h1>
              <p className="text-white/80 font-serif text-lg mb-16 italic">
                Hazırsan, bir dokunum yeter
              </p>
              
              <div className="relative inline-block w-full px-4">
                <motion.button
                  onClick={handleEnter}
                  className="w-full relative flex items-center justify-center gap-3 px-8 py-5 bg-white text-primary rounded-full font-serif text-xl shadow-[0_0_40px_rgba(255,255,255,0.4)] z-10 active:scale-95 transition-transform"
                >
                  Dokun Hazırsan <Heart size={20} className="fill-current" />
                </motion.button>
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-white pointer-events-none ml-4 mr-4"
                  animate={{ scale: [1, 1.3], opacity: [0.8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="relative z-10 w-full"
          >
            <FloatingParticles />

            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2, type: "spring" }}
              onClick={toggleMusic}
              className="fixed top-safe right-4 z-50 bg-primary/80 backdrop-blur-md text-white rounded-full p-4 shadow-xl active:scale-90 transition-transform mt-4"
            >
              {musicPlaying ? <Music size={20} /> : <VolumeX size={20} />}
            </motion.button>

            {/* Hero */}
            <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 py-20 text-center overflow-hidden w-full aurora-bg">
              <div className="z-10 w-full max-w-[390px]">
                <div className="flex justify-center flex-wrap gap-x-2 gap-y-1 text-primary drop-shadow-sm mb-6 font-script text-6xl md:text-8xl">
                  {titleText.map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: -50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1, type: "spring", bounce: 0.5 }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </div>
                
                <motion.div className="relative inline-block">
                  <motion.h3
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 2 }}
                    className="font-serif text-3xl text-foreground/80 tracking-[0.2em] uppercase font-light"
                  >
                    Sevgilim
                  </motion.h3>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, delay: 2.5, ease: "circOut" }}
                    className="absolute -bottom-4 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent origin-left"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 4, duration: 2 }}
                  className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center text-primary/60"
                >
                  <span className="text-[10px] uppercase tracking-[0.3em] mb-3 font-serif">Aşağı Kaydır</span>
                  <motion.div
                    animate={{ height: ["0px", "40px", "0px"], opacity: [0, 1, 0], y: [0, 20, 40] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-[1px] bg-primary/40"
                  />
                </motion.div>
              </div>
            </section>

            {/* Message */}
            <section className="py-24 px-4 w-full flex justify-center items-center">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2 }}
                className="w-full max-w-[390px] p-8 shimmer-border text-center shadow-2xl"
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  className="mb-8"
                >
                  <Heart className="w-10 h-10 mx-auto text-primary fill-primary/30" />
                </motion.div>
                
                <p className="font-serif text-xl leading-[1.8] text-foreground/90 italic">
                  {'Seninle geçen her an, hayatımın en güzel hediyesi. Gülüşün, bakışın, dokunuşun ve sevgin benim için tarif edilemez bir mutluluk, seni seviyorum son sevgilim.'.split(' ').map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="inline-block mr-1"
                    >
                      {word}
                    </motion.span>
                  ))}
                </p>
              </motion.div>
            </section>

            {/* Gallery */}
            <section className="py-24 px-4 w-full">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="font-script text-5xl text-primary mb-4">Anılarımız</h2>
                <p className="font-serif text-foreground/60 italic text-lg">Her kare, bir ömürlük hatıra</p>
              </motion.div>

              <div className="flex flex-col gap-8 w-full items-center">
                <PhotoCard src={photo1} caption="İlk Anımız" index={0} contain={true} />
                <PhotoCard src={photo2} caption="Birlikte Güldüğümüz An" index={1} />
                <PhotoCard src={photo3} caption="En Sevdiğim Gülüşün" index={2} />
                <PhotoCard src={photo4} caption="Seninle Her Yer Güzel" index={3} />
              </div>
            </section>

            {/* Love Quiz */}
            <LoveQuiz />

            {/* Poem */}
            <section className="py-32 px-4 w-full wave-bg relative">
              <div className="w-full max-w-[390px] mx-auto text-center relative z-10">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="space-y-8 font-serif text-xl text-foreground/90 leading-loose italic"
                >
                  <motion.div
                    animate={{ rotate: [-5, 5, -5], x: [-10, 10, -10] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="flex justify-center mb-10 text-primary/60"
                  >
                    <PenTool size={32} />
                  </motion.div>

                  {poemLines.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ delay: i * 0.8, duration: 1 }}
                    >
                      {line}
                    </motion.p>
                  ))}
                  
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 3.5, duration: 1 }}
                    className="pt-10"
                  >
                    <span className="font-script text-4xl text-primary not-italic">— Özdemir Asaf</span>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Closing */}
            <section className="min-h-[100dvh] flex flex-col items-center justify-center px-4 text-center py-24 relative overflow-hidden">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5 }}
                onViewportEnter={() => setExploded(true)}
                className="max-w-[390px] mx-auto z-10"
              >
                <motion.h2 
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  className="font-script text-6xl text-primary mb-10 drop-shadow-md"
                >
                  Seni Çok Seviyorum
                </motion.h2>
                <p className="font-serif text-xl text-foreground/80 mb-16 leading-relaxed px-4">
                  Yeni yaşın, sana kalbin kadar güzel şeyler getirsin.
                  <br /><br />
                  <span className="text-primary font-medium">İyi ki doğdun, iyi ki varsın.</span>
                </p>

                <div className="relative inline-flex items-center justify-center w-32 h-32">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                    className="z-10 relative"
                  >
                    <Heart className="w-20 h-20 text-primary fill-primary drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
                  </motion.div>
                  {/* Concentric ripple rings */}
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 rounded-full border-2 border-primary/40"
                      animate={{ scale: [1, 3], opacity: [0.8, 0] }}
                      transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.8, ease: "easeOut" }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* One-time heart explosion */}
              {exploded && (
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 50 }).map((_, i) => {
                    const angle = Math.random() * Math.PI * 2;
                    const velocity = 200 + Math.random() * 300;
                    const tx = Math.cos(angle) * velocity;
                    const ty = Math.sin(angle) * velocity;
                    return (
                      <motion.div
                        key={i}
                        className="absolute top-1/2 left-1/2 text-primary"
                        initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                        animate={{ opacity: 0, scale: Math.random() * 1.5 + 0.5, x: tx, y: ty }}
                        transition={{ duration: 1.5 + Math.random() * 1, ease: "easeOut" }}
                      >
                        <Heart className="w-6 h-6 fill-current" />
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
