import { motion } from "motion/react";
import { Video, FileText, Image as ImageIcon, Search, Filter } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export function Mediatheque() {
  const [activeFilter, setActiveFilter] = useState("Tous");

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  const filters = ["Tous", "Vidéos", "Articles", "Photos", "Publications"];

  const mediaItems = [
    {
      type: "Vidéo",
      title: "Témoignage : Mon Parcours Entrepreneurial",
      description: "Découvrez le témoignage inspirant de Marie, jeune entrepreneure accompagnée par le programme.",
      thumbnail: "https://images.unsplash.com/photo-1689763408012-8aa7d2dcd3d0?w=600&q=80",
      date: "15 Mars 2026",
      duration: "12 min"
    },
    {
      type: "Article",
      title: "Guide : Excellence Académique pour Étudiants",
      description: "Un guide complet avec des techniques éprouvées pour réussir vos études.",
      thumbnail: "https://images.unsplash.com/photo-1694286080685-279d3b3c8dfb?w=600&q=80",
      date: "10 Mars 2026",
      duration: "Lecture 8 min"
    },
    {
      type: "Vidéo",
      title: "Conférence : Leadership et Impact Social",
      description: "Replay de la conférence annuelle sur le leadership transformationnel.",
      thumbnail: "https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?w=600&q=80",
      date: "5 Mars 2026",
      duration: "1h 45min"
    },
    {
      type: "Photos",
      title: "Galerie : Retraite Spirituelle 2026",
      description: "Photos de notre retraite spirituelle annuelle qui s'est tenue à Ouidah.",
      thumbnail: "https://images.unsplash.com/photo-1688302528802-c9f5d5d56c5b?w=600&q=80",
      date: "28 Février 2026",
      duration: "45 photos"
    },
    {
      type: "Publication",
      title: "Rapport Annuel 2025",
      description: "Bilan complet de nos activités et impact en 2025.",
      thumbnail: "https://images.unsplash.com/photo-1543579135-7da3425f2dd5?w=600&q=80",
      date: "20 Février 2026",
      duration: "PDF - 38 pages"
    },
    {
      type: "Vidéo",
      title: "Atelier : Gestion du Temps pour Étudiants",
      description: "Techniques pratiques pour optimiser votre temps et augmenter votre productivité.",
      thumbnail: "https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?w=600&q=80",
      date: "12 Février 2026",
      duration: "35 min"
    },
    {
      type: "Article",
      title: "L'Entrepreneuriat Jeune au Bénin : État des Lieux",
      description: "Analyse approfondie des opportunités et défis pour les jeunes entrepreneurs.",
      thumbnail: "https://images.unsplash.com/photo-1689763408012-8aa7d2dcd3d0?w=600&q=80",
      date: "5 Février 2026",
      duration: "Lecture 15 min"
    },
    {
      type: "Photos",
      title: "Galerie : Cérémonie de Remise de Diplômes",
      description: "Moments forts de la cérémonie de remise des certificats de formation.",
      thumbnail: "https://images.unsplash.com/photo-1694286080685-279d3b3c8dfb?w=600&q=80",
      date: "25 Janvier 2026",
      duration: "62 photos"
    },
    {
      type: "Publication",
      title: "Magazine : Excellence & Leadership",
      description: "Édition trimestrielle de notre magazine institutionnel.",
      thumbnail: "https://images.unsplash.com/photo-1688302528802-c9f5d5d56c5b?w=600&q=80",
      date: "15 Janvier 2026",
      duration: "PDF - 24 pages"
    }
  ];

  const filteredItems = activeFilter === "Tous"
    ? mediaItems
    : mediaItems.filter(item => {
        if (activeFilter === "Vidéos") return item.type === "Vidéo";
        if (activeFilter === "Articles") return item.type === "Article";
        if (activeFilter === "Photos") return item.type === "Photos";
        if (activeFilter === "Publications") return item.type === "Publication";
        return true;
      });

  const getIcon = (type: string) => {
    switch (type) {
      case "Vidéo":
        return <Video size={20} />;
      case "Article":
        return <FileText size={20} />;
      case "Photos":
        return <ImageIcon size={20} />;
      case "Publication":
        return <FileText size={20} />;
      default:
        return <FileText size={20} />;
    }
  };

  return (
    <div className="bg-[#faf8f5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] text-white">
        {/* Media Background Effects */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-16 left-16 h-64 w-64 rounded-full bg-[#f6c34b]/10 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.08, 0.15, 0.08]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-16 right-16 h-72 w-72 rounded-full bg-[#46b17f]/8 blur-3xl"
          />

          {/* Animated Play Icons */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-32 right-32 opacity-10"
          >
            <Video size={48} className="text-[#f6c34b]" />
          </motion.div>
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, -3, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-32 left-32 opacity-8"
          >
            <ImageIcon size={40} className="text-[#46b17f]" />
          </motion.div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl mb-6"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-[#f6c34b]"
                />
                Médiathèque Interactive
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
                Découvrez Notre
                <span className="block bg-gradient-to-r from-[#f6c34b] via-[#46b17f] to-[#2d8659] bg-clip-text text-transparent">
                  Histoire Visuelle
                </span>
              </h1>

              <p className="text-lg leading-8 text-white/80 mb-8">
                Plongez dans notre univers à travers des vidéos inspirantes, des articles enrichissants, des galeries photos captivantes et des publications exclusives qui racontent l'impact de nos actions.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4 text-center">
                  <Video className="w-8 h-8 mx-auto mb-2 text-[#f6c34b]" />
                  <p className="text-2xl font-bold text-white">50+</p>
                  <p className="text-xs text-white/70">Vidéos</p>
                </div>
                <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4 text-center">
                  <FileText className="w-8 h-8 mx-auto mb-2 text-[#46b17f]" />
                  <p className="text-2xl font-bold text-white">100+</p>
                  <p className="text-xs text-white/70">Articles</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#f6c34b] to-[#d4a829] px-8 py-4 text-base font-semibold text-[#0f1a13] shadow-xl shadow-[#f6c34b]/20 transition-all duration-300"
                >
                  Explorer le contenu
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-2"
                  >
                    →
                  </motion.div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
                >
                  <Search size={18} className="mr-2" />
                  Rechercher
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative"
            >
              {/* Media Grid Preview */}
              <div className="relative h-96">
                {/* Video Card */}
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 2, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-0 left-0 w-48 h-32 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="relative h-full">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1689763408012-8aa7d2dcd3d0?w=300&q=80"
                      alt="Vidéo"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center"
                      >
                        <Video size={20} className="text-white ml-1" />
                      </motion.div>
                    </div>
                    <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-xl px-2 py-1 rounded text-xs text-white">
                      12 min
                    </div>
                  </div>
                </motion.div>

                {/* Article Card */}
                <motion.div
                  animate={{
                    y: [0, 10, 0],
                    rotate: [0, -1, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute top-20 right-0 w-44 h-28 rounded-2xl bg-gradient-to-br from-[#f6c34b]/20 to-[#d4a829]/20 backdrop-blur-xl border border-white/10 shadow-2xl p-4"
                >
                  <FileText className="w-6 h-6 text-[#f6c34b] mb-2" />
                  <p className="text-sm font-semibold text-white mb-1">Guide Excellence</p>
                  <p className="text-xs text-white/70">Lecture 8 min</p>
                </motion.div>

                {/* Photo Card */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    rotate: [0, 1, 0]
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                  className="absolute bottom-0 left-12 w-52 h-36 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="relative h-full">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1694286080685-279d3b3c8dfb?w=300&q=80"
                      alt="Photo"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-xl px-2 py-1 rounded text-xs text-white">
                      Galerie Retraite
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Featured Content Badge */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 bg-gradient-to-r from-[#f6c34b] to-[#d4a829] text-[#0f1a13] px-4 py-2 rounded-full text-sm font-bold shadow-xl"
              >
                Contenu frais
              </motion.div>

              {/* Media Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 grid grid-cols-3 gap-4"
              >
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#f6c34b]">200+</p>
                  <p className="text-xs text-white/70">Contenus</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#46b17f]">15k+</p>
                  <p className="text-xs text-white/70">Vues</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#2d8659]">500+</p>
                  <p className="text-xs text-white/70">Téléchargements</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-12 bg-white border-b border-[#1a6b3c]/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b6b]" size={20} />
              <input
                type="text"
                placeholder="Rechercher dans la médiathèque..."
                className="w-full pl-12 pr-4 py-3 bg-[#faf8f5] border border-[#1a6b3c]/20 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1a6b3c]"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-3 flex-wrap">
              <Filter className="text-[#6b6b6b]" size={20} />
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2 rounded-full font-medium transition-all ${
                    activeFilter === filter
                      ? "bg-[#1a6b3c] text-white shadow-lg"
                      : "bg-white text-[#6b6b6b] hover:bg-[#faf8f5]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Media Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02] cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13]/80 via-transparent to-transparent" />

                  {/* Type Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full flex items-center gap-2">
                    {getIcon(item.type)}
                    <span className="text-sm font-semibold text-[#0f1a13]">{item.type}</span>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#1a6b3c]/90 backdrop-blur-sm rounded-full">
                    <span className="text-sm font-semibold text-white">{item.duration}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-sm text-[#6b6b6b] mb-2">{item.date}</div>
                  <h3 className="font-display font-semibold text-xl text-[#0f1a13] mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[#6b6b6b] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <motion.div
              {...fadeInUp}
              className="text-center py-20"
            >
              <p className="text-xl text-[#6b6b6b]">Aucun contenu trouvé dans cette catégorie.</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
