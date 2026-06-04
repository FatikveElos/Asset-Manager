import { useState, useRef, useEffect } from "react";
import photo1 from "@assets/WhatsApp_Image_2026-06-04_at_14.06.44_1780571340285.jpeg";
import photo2 from "@assets/WhatsApp_Image_2026-06-04_at_14.07.06_(1)_1780571408641.jpeg";
import photo3 from "@assets/WhatsApp_Image_2026-06-04_at_14.07.44_(1)_1780571478949.jpeg";
import photo4 from "@assets/WhatsApp_Image_2026-06-04_at_14.08.10_(2)_1780571573661.jpeg";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Heart, Music, VolumeX } from "lucide-react";

const YOUTUBE_VIDEO_ID = "Nq4fzLfNhzE";

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 12 + Math.random() * 14,
      size: 8 + Math.random() * 18,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-[-50px] text-primary/25"
          initial={{ y: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: -1300,
            x: Math.sin(heart.id * 0.7) * 80,
            opacity: [0, 0.7, 0],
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

const PhotoCard = ({
  src,
  caption,
  index,
  large,
}: {
  src?: string;
  caption: string;
  index: number;
  large?: boolean;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30, rotate: large ? 0 : index % 2 === 0 ? -1.5 : 1.5 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.8, delay: index * 0.12 }}
    whileHover={{ scale: 1.02, rotate: 0 }}
    className={`relative bg-white rounded-2xl overflow-hidden shadow-xl${large ? " col-span-2" : ""}`}
    data-testid={`photo-card-${index}`}
  >
    <div className={`${large ? "aspect-[3/4]" : "aspect-[4/5]"} bg-secondary/40 relative overflow-hidden`}>
      {src ? (
        <img
          src={src}
          alt={caption}
          className={`w-full h-full ${large ? "object-contain" : "object-cover object-center"}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-primary/40 gap-3">
          <Heart className="w-10 h-10 fill-primary/20" />
          <span className="text-sm font-serif text-center px-4 leading-snug text-primary/50">
            Fotoğraf yakında eklenecek
          </span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/15 to-transparent" />
    </div>
    <div className="p-4 bg-white text-center">
      <p className={`font-script text-primary${large ? " text-3xl" : " text-2xl"}`}>{caption}</p>
    </div>
  </motion.div>
);

export default function App() {
  const [entered, setEntered] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(true);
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

  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const photos = [
    { caption: "İlk Anımız", src: photo1, large: true },
    { caption: "Birlikte Güldüğümüz An", src: photo2, large: false },
    { caption: "En Sevdiğim Gülüşün", src: photo3, large: false },
    { caption: "Seninle Her Yer Güzel", src: photo4, large: false },
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-background relative selection:bg-primary/20">
      {/* Hidden YouTube player for background music */}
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
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary text-primary-foreground"
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
          >
            {/* Splash background shimmer */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-white/10"
                  style={{
                    width: 60 + Math.random() * 120,
                    height: 60 + Math.random() * 120,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.05, 0.2, 0.05],
                  }}
                  transition={{
                    duration: 4 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="text-center px-8 z-10"
            >
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="mb-8"
              >
                <Heart className="w-14 h-14 mx-auto fill-white/80 text-white/80" />
              </motion.div>
              <h1 className="text-3xl md:text-5xl font-sans mb-4 tracking-wide font-light">
                Sadece Senin İçin...
              </h1>
              <p className="text-white/60 font-serif text-base mb-12 italic">
                Hazırsan, bir dokunum yeter
              </p>
              <motion.button
                onClick={handleEnter}
                className="inline-flex items-center justify-center px-10 py-4 bg-white text-primary rounded-full font-serif text-lg shadow-2xl"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0px 0px 0px 0px rgba(255,255,255,0.4)",
                    "0px 0px 0px 18px rgba(255,255,255,0)",
                  ],
                }}
                transition={{ repeat: Infinity, duration: 2 }}
                data-testid="button-enter"
              >
                <span className="flex items-center gap-2">
                  Dokun Hazırsan <Heart size={18} className="fill-current" />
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

            {/* Music toggle button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              onClick={toggleMusic}
              className="fixed top-4 right-4 z-50 bg-primary/80 backdrop-blur-sm text-white rounded-full p-3 shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              data-testid="button-music-toggle"
            >
              {musicPlaying ? <Music size={18} /> : <VolumeX size={18} />}
            </motion.button>

            {/* ── Hero ── */}
            <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
              {/* Decorative background orbs */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
              </div>

              <motion.div style={{ y: y1, opacity: opacityFade }} className="z-10">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.6, delay: 0.6 }}
                  className="font-script text-6xl md:text-9xl text-primary mb-6 drop-shadow-sm"
                >
                  İyi ki Doğdun
                </motion.h2>
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5, delay: 1.8 }}
                  className="font-serif text-2xl md:text-4xl text-foreground/70 tracking-widest uppercase font-light"
                >
                  Sevgilim
                </motion.h3>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.2, delay: 2.5 }}
                  className="mt-8 h-[1px] w-32 bg-primary/30 mx-auto"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.2, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-primary/50"
              >
                <span className="text-xs uppercase tracking-widest mb-2 font-serif">Aşağı Kaydır</span>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                  className="h-10 w-[1px] bg-primary/30"
                />
              </motion.div>
            </section>

            {/* ── Heartfelt Message ── */}
            <section className="py-24 md:py-32 px-6 max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="mb-8"
                >
                  <Heart className="w-8 h-8 mx-auto text-primary/60 fill-primary/40" />
                </motion.div>
                <p className="font-serif text-xl md:text-2xl leading-relaxed text-foreground/85 italic">Seninle geçen her an, hayatımın en güzel hediyesi. Gülüşün, bakışın, dokunuşun ve sevgin benim için tarif edilemez bir mutluluk, seni seviyorum son sevgilim.</p>
                <div className="mt-10 h-[1px] w-24 bg-primary/20 mx-auto" />
              </motion.div>
            </section>

            {/* ── Photo Gallery ── */}
            <section className="py-20 px-6 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8 }}
                className="text-center mb-14"
              >
                <h2 className="font-script text-5xl md:text-6xl text-primary mb-3">Anılarımız</h2>
                <p className="font-serif text-foreground/50 text-base italic">
                  Her kare, bir ömürlük hatıra
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {photos.map((photo, i) => (
                  <PhotoCard
                    key={i}
                    index={i}
                    src={photo.src}
                    caption={photo.caption}
                    large={photo.large}
                  />
                ))}
              </div>
            </section>

            {/* ── Poem Section ── */}
            <section className="py-24 md:py-32 px-6 bg-primary/5 relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
              </div>
              <div className="max-w-2xl mx-auto text-center relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 1 }}
                  className="space-y-5 font-serif text-lg md:text-xl text-foreground/80 leading-loose italic"
                >
                  <p>"Seni bulmaktan çok aramak isterim,</p>
                  <p>Seni sevmeden önce anlamak isterim,</p>
                  <p>Seni bir yaşam boyu bitirmek değil de,</p>
                  <p>Sana hep yeniden başlamak isterim."</p>
                  <div className="pt-6">
                    <span className="font-script text-3xl text-primary not-italic">— Özdemir Asaf</span>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* ── Closing ── */}
            <section className="min-h-[80dvh] flex flex-col items-center justify-center px-6 text-center py-24">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.5 }}
                className="max-w-2xl mx-auto"
              >
                <h2 className="font-script text-6xl md:text-8xl text-primary mb-8 drop-shadow-sm">
                  Seni Çok Seviyorum
                </h2>
                <p className="font-serif text-xl md:text-2xl text-foreground/70 mb-14 leading-relaxed">
                  Yeni yaşın, sana kalbin kadar güzel şeyler getirsin.
                  <br />
                  <span className="text-primary/80">İyi ki doğdun, iyi ki varsın.</span>
                </p>

                <div className="relative inline-block" data-testid="closing-heart">
                  <motion.div
                    animate={{ scale: [1, 1.12, 1] }}
                    transition={{ repeat: Infinity, duration: 1.6 }}
                  >
                    <Heart className="w-16 h-16 text-primary fill-primary" />
                  </motion.div>
                  <motion.div
                    animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.6 }}
                    className="absolute inset-0 bg-primary/30 rounded-full blur-xl"
                  />
                </div>
              </motion.div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
