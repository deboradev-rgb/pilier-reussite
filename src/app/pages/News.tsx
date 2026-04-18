import { motion } from "motion/react";
import { Calendar, Tag, Clock, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";
import pilier1 from "../../assets/pilier1.jpeg";
import pilier2 from "../../assets/pilier2.jpeg";

export function News() {
  const [activeCategory, setActiveCategory] = useState("Tous");

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  const categories = ["Tous", "Formations", "Événements", "Partenariats", "Témoignages"];

  const newsItems = [
    {
      title: "Lancement du Programme d'Excellence 2026",
      category: "Formations",
      date: "12 Avril 2026",
      readTime: "5 min",
      excerpt: "Nous sommes heureux d'annoncer le lancement de notre nouveau programme d'excellence académique destiné aux étudiants des universités du Bénin.",
      image: "https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?w=800&q=80",
      featured: true
    },
    {
      title: "Conférence sur l'Entrepreneuriat Jeune",
      category: "Événements",
      date: "25 Mars 2026",
      readTime: "3 min",
      excerpt: "Plus de 200 jeunes entrepreneurs se sont réunis pour notre conférence annuelle sur l'entrepreneuriat et l'innovation.",
      image: "https://images.unsplash.com/photo-1688302528802-c9f5d5d56c5b?w=800&q=80",
      featured: true
    },
    {
      title: "Nouveau Partenariat avec l'Université d'Abomey-Calavi",
      category: "Partenariats",
      date: "18 Mars 2026",
      readTime: "4 min",
      excerpt: "Signature d'un accord de partenariat stratégique pour l'accompagnement des étudiants en entrepreneuriat et leadership.",
      image: "https://images.unsplash.com/photo-1543579135-7da3425f2dd5?w=800&q=80",
      featured: false
    },
    {
      title: "Témoignage : De l'Université à l'Entrepreneuriat",
      category: "Témoignages",
      date: "10 Mars 2026",
      readTime: "6 min",
      excerpt: "Découvrez le parcours inspirant de Jean-Marc, ancien participant du programme qui a lancé sa propre entreprise tech.",
      image: "https://images.unsplash.com/photo-1689763408012-8aa7d2dcd3d0?w=800&q=80",
      featured: false
    },
    {
      title: "Atelier de Leadership pour 50 Jeunes Leaders",
      category: "Formations",
      date: "5 Mars 2026",
      readTime: "3 min",
      excerpt: "Formation intensive de trois jours sur le leadership transformationnel et l'impact social.",
      image: "https://images.unsplash.com/photo-1694286080685-279d3b3c8dfb?w=800&q=80",
      featured: false
    },
    {
      title: "Célébration : 8 Ans d'Impact au Service de la Jeunesse",
      category: "Événements",
      date: "28 Février 2026",
      readTime: "5 min",
      excerpt: "Retour sur huit années de transformation et d'accompagnement de la jeunesse béninoise.",
      image: "https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?w=800&q=80",
      featured: false
    },
    {
      title: "Lancement de la Bourse d'Excellence Académique",
      category: "Formations",
      date: "20 Février 2026",
      readTime: "4 min",
      excerpt: "Programme de bourses pour soutenir les étudiants méritants dans la poursuite de leurs études.",
      image: "https://images.unsplash.com/photo-1688302528802-c9f5d5d56c5b?w=800&q=80",
      featured: false
    },
    {
      title: "Partenariat International avec des ONG Africaines",
      category: "Partenariats",
      date: "12 Février 2026",
      readTime: "5 min",
      excerpt: "Extension de notre réseau avec des organisations partenaires au Ghana, Togo et Côte d'Ivoire.",
      image: "https://images.unsplash.com/photo-1543579135-7da3425f2dd5?w=800&q=80",
      featured: false
    },
    {
      title: "Formation en Communication Digitale",
      category: "Formations",
      date: "5 Février 2026",
      readTime: "3 min",
      excerpt: "Atelier pratique sur les stratégies de communication digitale pour entrepreneurs.",
      image: "https://images.unsplash.com/photo-1689763408012-8aa7d2dcd3d0?w=800&q=80",
      featured: false
    }
  ];

  const filteredNews = activeCategory === "Tous"
    ? newsItems
    : newsItems.filter(item => item.category === activeCategory);

  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = filteredNews.filter(item => !item.featured);

  return (
    <div className="bg-[#faf8f5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-[#1a1a1a] via-[#0f0f0f] to-[#1a1a1a] text-white">
        {/* News Background Effects */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.15, 0.1]
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-20 h-80 w-80 rounded-full bg-[#f6c34b]/8 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.08, 0.12, 0.08]
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-[#46b17f]/6 blur-3xl"
          />

          {/* Newspaper Lines Animation */}
          <div className="absolute inset-0 opacity-5">
            <motion.div
              animate={{
                x: [0, 50, 0],
                y: [0, 30, 0]
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)`,
                backgroundSize: '50px 50px'
              }}
            />
          </div>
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
                Actualités & Événements
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
                L'Information
                <span className="block bg-gradient-to-r from-[#f6c34b] via-[#46b17f] to-[#2d8659] bg-clip-text text-transparent">
                  au Cœur de l'Action
                </span>
              </h1>

              <p className="text-lg leading-8 text-white/80 mb-8">
                Restez informé des dernières nouvelles, événements marquants, partenariats stratégiques et témoignages inspirants qui rythment notre mission auprès de la jeunesse béninoise.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 rounded-full bg-[#f6c34b] flex items-center justify-center flex-shrink-0"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </motion.div>
                  <span className="text-white/90">Articles exclusifs et reportages</span>
                </div>
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1 }}
                    className="w-5 h-5 rounded-full bg-[#46b17f] flex items-center justify-center flex-shrink-0"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </motion.div>
                  <span className="text-white/90">Couverture d'événements en direct</span>
                </div>
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 2 }}
                    className="w-5 h-5 rounded-full bg-[#2d8659] flex items-center justify-center flex-shrink-0"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </motion.div>
                  <span className="text-white/90">Témoignages et success stories</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#f6c34b] to-[#d4a829] px-8 py-4 text-base font-semibold text-[#0f1a13] shadow-xl shadow-[#f6c34b]/20 transition-all duration-300"
                >
                  <Calendar size={18} className="mr-2" />
                  Voir les actualités
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
                >
                  S'abonner à la newsletter
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative h-96"
            >
              {/* Pilier Image 1 - Top Left */}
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
                className="absolute top-0 left-0 w-56 h-64 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
              >
                <ImageWithFallback
                  src={pilier1}
                  alt="Pilier 1 - Impact jeunesse"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </motion.div>

              {/* Pilier Image 2 - Bottom Right */}
              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -2, 0]
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute bottom-0 right-0 w-52 h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
              >
                <ImageWithFallback
                  src={pilier2}
                  alt="Pilier 2 - Excellence"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </motion.div>

              {/* Center Accent Badge */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 3, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-[#f6c34b] to-[#d4a829] text-[#0f1a13] px-6 py-4 rounded-full font-bold shadow-2xl"
              >
                <p className="text-sm">Nos Réalisations</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-white border-b border-[#1a6b3c]/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? "bg-[#1a6b3c] text-white shadow-lg scale-105"
                    : "bg-[#faf8f5] text-[#6b6b6b] hover:bg-[#e8e5df]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured News */}
      {activeCategory === "Tous" && (
        <section className="py-20 lg:py-32 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div {...fadeInUp} className="mb-12">
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#0f1a13]">
                À la Une
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8">
              {featuredNews.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-[#faf8f5] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13]/80 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#c9a227] rounded-full">
                      <span className="text-sm font-semibold text-[#0f1a13]">{item.category}</span>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center gap-4 text-sm text-[#6b6b6b] mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={16} />
                        {item.date}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={16} />
                        {item.readTime}
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-2xl lg:text-3xl text-[#0f1a13] mb-4 leading-tight">
                      {item.title}
                    </h3>

                    <p className="text-[#6b6b6b] leading-relaxed mb-6">
                      {item.excerpt}
                    </p>

                    <button className="inline-flex items-center gap-2 text-[#1a6b3c] font-semibold group-hover:gap-4 transition-all">
                      Lire la suite
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular News Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          {activeCategory === "Tous" && (
            <motion.div {...fadeInUp} className="mb-12">
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#0f1a13]">
                Toutes les actualités
              </h2>
            </motion.div>
          )}

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {regularNews.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02] cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13]/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#c9a227] rounded-full">
                    <span className="text-sm font-semibold text-[#0f1a13]">{item.category}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-[#6b6b6b] mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      {item.readTime}
                    </div>
                  </div>

                  <h3 className="font-display font-semibold text-xl text-[#0f1a13] mb-3 leading-tight">
                    {item.title}
                  </h3>

                  <p className="text-[#6b6b6b] text-sm leading-relaxed mb-4">
                    {item.excerpt}
                  </p>

                  <button className="inline-flex items-center gap-2 text-[#1a6b3c] font-semibold text-sm group-hover:gap-3 transition-all">
                    Lire la suite
                    <ArrowRight size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {filteredNews.length === 0 && (
            <motion.div
              {...fadeInUp}
              className="text-center py-20"
            >
              <p className="text-xl text-[#6b6b6b]">Aucune actualité dans cette catégorie.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-3xl p-12 lg:p-16 text-white"
          >
            <h2 className="font-display font-bold text-3xl lg:text-5xl mb-6">
              Restez informés
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Inscrivez-vous à notre newsletter pour recevoir nos actualités et événements directement dans votre boîte mail.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-6 py-4 rounded-full text-[#0f1a13] focus:outline-none focus:ring-2 focus:ring-[#c9a227]"
              />
              <button className="px-8 py-4 bg-[#c9a227] text-[#0f1a13] font-semibold rounded-full hover:bg-[#d4a829] transition-all hover:shadow-2xl hover:scale-105 whitespace-nowrap">
                S'abonner
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
