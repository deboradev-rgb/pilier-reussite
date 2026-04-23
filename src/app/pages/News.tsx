import { motion } from "motion/react";
import { Calendar, Tag, Clock, ArrowRight, Users, Briefcase, Heart, Award } from "lucide-react";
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

  // Images pour les différentes catégories
  const formationImages = [
    new URL('../../assets/Atelier.jpeg', import.meta.url).href,
    new URL('../../assets/Graphisme IA.jpeg', import.meta.url).href,
    new URL('../../assets/Maintenance.jpeg', import.meta.url).href,
    new URL('../../assets/web.jpeg', import.meta.url).href,
    new URL('../../assets/Parakou6.jpeg', import.meta.url).href,
    new URL('../../assets/Parakou7.jpeg', import.meta.url).href,
    new URL('../../assets/Parakou10.jpeg', import.meta.url).href
  ];

  const evenementsImages = [
    new URL('../../assets/parakou.jpeg', import.meta.url).href,
    new URL('../../assets/parakou1.jpeg', import.meta.url).href,
    new URL('../../assets/parakou2.jpeg', import.meta.url).href,
    new URL('../../assets/parakou3.jpeg', import.meta.url).href,
    new URL('../../assets/parakou4.jpeg', import.meta.url).href,
    new URL('../../assets/parakou5.jpeg', import.meta.url).href,
    new URL('../../assets/parakou8.jpeg', import.meta.url).href,
    new URL('../../assets/parakou9.jpeg', import.meta.url).href,
    new URL('../../assets/parakou11.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve1.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve2.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve3.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve4.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve5.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve6.jpeg', import.meta.url).href,
    new URL('../../assets/participant.jpeg', import.meta.url).href,
    new URL('../../assets/parakouu.jpeg', import.meta.url).href,
    new URL('../../assets/maman.jpeg', import.meta.url).href,
    new URL('../../assets/etudiant1.jpeg', import.meta.url).href,
    new URL('../../assets/Etudiant2.jpeg', import.meta.url).href
  ];

  const partenairesImages = [
    new URL('../../assets/rifi.jpeg', import.meta.url).href,
    new URL('../../assets/rifi.png', import.meta.url).href,
    new URL('../../assets/lcs.png', import.meta.url).href,
    new URL('../../assets/esgis.png', import.meta.url).href
  ];

  const temoignagesImages = [
    new URL('../../assets/Temoignage1.jpeg', import.meta.url).href,
    new URL('../../assets/Temoignage2.jpeg', import.meta.url).href,
    new URL('../../assets/Temoignage3.jpeg', import.meta.url).href,
    new URL('../../assets/Temoignage4.jpeg', import.meta.url).href,
    new URL('../../assets/Temoignage5.jpeg', import.meta.url).href,
    new URL('../../assets/Temoignage6.jpeg', import.meta.url).href,
    new URL('../../assets/Temoignage7.jpeg', import.meta.url).href,
    new URL('../../assets/Temoignage8.jpeg', import.meta.url).href,
    new URL('../../assets/Temoignage9.jpeg', import.meta.url).href
  ];

  const newsItems = [
    // Formations (7 articles)
    {
      title: "Lancement du Programme d'Excellence 2026",
      category: "Formations",
      date: "12 Avril 2026",
      readTime: "5 min",
      excerpt: "Nous sommes heureux d'annoncer le lancement de notre nouveau programme d'excellence académique destiné aux étudiants des universités du Bénin.",
      image: formationImages[0],
      featured: true
    },
    {
      title: "Atelier de Graphisme IA",
      category: "Formations",
      date: "5 Avril 2026",
      readTime: "3 min",
      excerpt: "Formation intensive sur l'intelligence artificielle appliquée au graphisme et à la création visuelle.",
      image: formationImages[1],
      featured: false
    },
    {
      title: "Maintenance Informatique",
      category: "Formations",
      date: "28 Mars 2026",
      readTime: "4 min",
      excerpt: "Apprenez les bases de la maintenance matérielle et logicielle des ordinateurs.",
      image: formationImages[2],
      featured: false
    },
    {
      title: "Développement Web Moderne",
      category: "Formations",
      date: "20 Mars 2026",
      readTime: "6 min",
      excerpt: "Formation complète sur les technologies web modernes : HTML, CSS, JavaScript et React.",
      image: formationImages[3],
      featured: false
    },
    {
      title: "Leadership Transformationnel",
      category: "Formations",
      date: "15 Mars 2026",
      readTime: "5 min",
      excerpt: "Développez vos compétences en leadership pour devenir un leader d'influence.",
      image: formationImages[4],
      featured: true
    },
    {
      title: "Marketing Digital Avancé",
      category: "Formations",
      date: "10 Mars 2026",
      readTime: "4 min",
      excerpt: "Maîtrisez les stratégies digitales pour booster votre visibilité en ligne.",
      image: formationImages[5],
      featured: false
    },
    {
      title: "Prise de Parole en Public",
      category: "Formations",
      date: "5 Mars 2026",
      readTime: "3 min",
      excerpt: "Techniques pour vaincre le trac et captiver votre audience.",
      image: formationImages[6],
      featured: false
    },

    // Événements (8 articles)
    {
      title: "Conférence sur l'Entrepreneuriat Jeune",
      category: "Événements",
      date: "25 Mars 2026",
      readTime: "3 min",
      excerpt: "Plus de 200 jeunes entrepreneurs se sont réunis pour notre conférence annuelle sur l'entrepreneuriat et l'innovation.",
      image: evenementsImages[0],
      featured: true
    },
    {
      title: "Cérémonie de Remise d'Attestations",
      category: "Événements",
      date: "18 Mars 2026",
      readTime: "4 min",
      excerpt: "Cérémonie solennelle de remise des attestations aux participants des formations en prise de parole.",
      image: evenementsImages[1],
      featured: false
    },
    {
      title: "Séance Photo Formateurs Participants",
      category: "Événements",
      date: "15 Mars 2026",
      readTime: "2 min",
      excerpt: "Moments de partage entre les formateurs en maintenance informatique et les participants.",
      image: evenementsImages[2],
      featured: false
    },
    {
      title: "Lancement du Programme CIJEL 2025",
      category: "Événements",
      date: "10 Mars 2026",
      readTime: "5 min",
      excerpt: "Cérémonie officielle de lancement du programme CIJEL 2025 avec la présidente des Piliers de la Réussite.",
      image: evenementsImages[3],
      featured: true
    },
    {
      title: "Marches de la Réussite avec les Élèves",
      category: "Événements",
      date: "5 Mars 2026",
      readTime: "4 min",
      excerpt: "Séances inspirantes des marches de la réussite organisées avec les élèves pour les motiver vers l'excellence.",
      image: evenementsImages[9],
      featured: false
    },
    {
      title: "Séance de Partage d'Expérience",
      category: "Événements",
      date: "28 Février 2026",
      readTime: "3 min",
      excerpt: "Moments d'échange et de partage d'expériences entre formateurs et participants.",
      image: evenementsImages[16],
      featured: false
    },
    {
      title: "Formation en Rédaction Web",
      category: "Événements",
      date: "20 Février 2026",
      readTime: "3 min",
      excerpt: "Atelier pratique sur les techniques de rédaction web pour créer du contenu engageant.",
      image: evenementsImages[4],
      featured: false
    },
    {
      title: "Formation en Photographie",
      category: "Événements",
      date: "15 Février 2026",
      readTime: "4 min",
      excerpt: "Apprenez les techniques professionnelles de photographie pour capturer des moments uniques.",
      image: evenementsImages[5],
      featured: false
    },

    // Partenariats (4 articles)
    {
      title: "Partenariat Stratégique avec RIFI (JPEG)",
      category: "Partenariats",
      date: "15 Mars 2026",
      readTime: "4 min",
      excerpt: "Signature d'un accord de partenariat stratégique avec RIFI pour l'accompagnement des jeunes entrepreneurs et le développement de projets innovants.",
      image: partenairesImages[0],
      featured: true
    },
    {
      title: "Partenariat avec RIFI (PNG)",
      category: "Partenariats",
      date: "12 Mars 2026",
      readTime: "4 min",
      excerpt: "Renforcement du partenariat avec RIFI pour étendre nos actions d'accompagnement entrepreneurial.",
      image: partenairesImages[1],
      featured: false
    },
    {
      title: "Partenariat avec LCS",
      category: "Partenariats",
      date: "8 Mars 2026",
      readTime: "3 min",
      excerpt: "Nouveau partenariat avec LCS pour le développement de solutions innovantes et l'accompagnement digital.",
      image: partenairesImages[2],
      featured: false
    },
    {
      title: "Partenariat avec ESGIS",
      category: "Partenariats",
      date: "5 Mars 2026",
      readTime: "3 min",
      excerpt: "Collaboration avec ESGIS pour offrir des formations certifiantes aux étudiants en management et entrepreneuriat.",
      image: partenairesImages[3],
      featured: false
    },

    // Témoignages (6 articles)
    {
      title: "Témoignage : Parcours Inspirant",
      category: "Témoignages",
      date: "10 Mars 2026",
      readTime: "6 min",
      excerpt: "Découvrez le parcours inspirant de Salim YR, participant du programme devenu entrepreneur à succès.",
      image: temoignagesImages[0],
      featured: true
    },
    {
      title: "Témoignage : La Formation qui a Changé ma Vie",
      category: "Témoignages",
      date: "5 Mars 2026",
      readTime: "5 min",
      excerpt: "Romaine partage son expérience transformatrice grâce au programme et comment elle a trouvé sa voie.",
      image: temoignagesImages[1],
      featured: false
    },
    {
      title: "Témoignage : De l'Université à l'Entrepreneuriat",
      category: "Témoignages",
      date: "28 Février 2026",
      readTime: "7 min",
      excerpt: "Sostène raconte son passage de l'université à la création d'entreprise et les défis relevés.",
      image: temoignagesImages[2],
      featured: false
    },
    {
      title: "Témoignage : Leadership et Impact",
      category: "Témoignages",
      date: "20 Février 2026",
      readTime: "5 min",
      excerpt: "Elisée Jesusdjlo témoigne de l'impact du programme sur son leadership et sa carrière.",
      image: temoignagesImages[3],
      featured: false
    },
    {
      title: "Témoignage : Réussite Académique",
      category: "Témoignages",
      date: "15 Février 2026",
      readTime: "4 min",
      excerpt: "Comment le programme a aidé des étudiants à exceller dans leurs études et à décrocher des bourses.",
      image: temoignagesImages[4],
      featured: false
    },
    {
      title: "Témoignage : Transformation Spirituelle",
      category: "Témoignages",
      date: "10 Février 2026",
      readTime: "5 min",
      excerpt: "Découvrez comment la dimension spirituelle du programme a transformé des vies.",
      image: temoignagesImages[5],
      featured: false
    }
  ];

  const getFilteredNews = () => {
    if (activeCategory === "Tous") {
      return newsItems;
    }
    return newsItems.filter(item => item.category === activeCategory);
  };

  const filteredNews = getFilteredNews();
  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = filteredNews.filter(item => !item.featured);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Formations":
        return <Briefcase size={16} className="mr-1" />;
      case "Événements":
        return <Users size={16} className="mr-1" />;
      case "Partenariats":
        return <Heart size={16} className="mr-1" />;
      case "Témoignages":
        return <Award size={16} className="mr-1" />;
      default:
        return <Tag size={16} className="mr-1" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Formations":
        return "bg-blue-500";
      case "Événements":
        return "bg-purple-500";
      case "Partenariats":
        return "bg-green-500";
      case "Témoignages":
        return "bg-orange-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a]">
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
                className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl mb-6 dark:bg-[#0f1a13]/50 dark:text-white/90"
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
                Restez informé des dernières nouvelles, événements marquants, partenariats stratégiques et témoignages inspirants qui rythment notre mission auprès de la jeunesse béninoise et africaine.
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
                  className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20 dark:bg-[#0f1a13]/50 dark:text-white dark:hover:bg-[#1a2c24]/50"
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
      <section className="sticky top-0 z-20 py-4 bg-[#0f1a13]/95 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full font-medium transition-all flex items-center gap-1 ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-[#f6c34b] to-[#d4a829] text-[#0f1a13] shadow-lg scale-105"
                    : "bg-white/10 text-white/70 hover:bg-white/20"
                }`}
              >
                {category !== "Tous" && getCategoryIcon(category)}
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured News */}
      {activeCategory === "Tous" && (
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div {...fadeInUp} className="mb-10">
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-white flex items-center gap-2">
                <span className="w-8 h-1 bg-[#f6c34b] rounded-full"></span>
                À la Une
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-6">
              {featuredNews.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a] rounded-2xl overflow-hidden border border-white/10 hover:border-[#f6c34b]/30 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13] via-transparent to-transparent" />
                    <div className={`absolute top-4 left-4 px-3 py-1.5 ${getCategoryColor(item.category)} rounded-full flex items-center gap-1 shadow-lg`}>
                      {getCategoryIcon(item.category)}
                      <span className="text-sm font-semibold text-white">{item.category}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-white/50 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {item.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        {item.readTime}
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-xl lg:text-2xl text-white mb-3 leading-tight">
                      {item.title}
                    </h3>

                    <p className="text-white/60 leading-relaxed mb-4">
                      {item.excerpt}
                    </p>

                    <button className="inline-flex items-center gap-2 text-[#f6c34b] font-semibold group-hover:gap-3 transition-all">
                      Lire la suite
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular News Grid */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          {activeCategory === "Tous" && regularNews.length > 0 && (
            <motion.div {...fadeInUp} className="mb-10">
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-white flex items-center gap-2">
                <span className="w-8 h-1 bg-[#46b17f] rounded-full"></span>
                Toutes les actualités
              </h2>
            </motion.div>
          )}

          {activeCategory !== "Tous" && (
            <motion.div {...fadeInUp} className="mb-10 text-center">
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-white">
                {activeCategory}
              </h2>
              <p className="text-white/50 mt-2">
                {filteredNews.length} article{filteredNews.length > 1 ? 's' : ''} dans cette catégorie
              </p>
            </motion.div>
          )}

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {regularNews.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-[#0f1a13] rounded-2xl overflow-hidden border border-white/10 hover:border-[#f6c34b]/30 transition-all hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13] via-transparent to-transparent" />
                  <div className={`absolute top-3 left-3 px-2 py-1 ${getCategoryColor(item.category)} rounded-full flex items-center gap-1 text-xs shadow-lg`}>
                    {getCategoryIcon(item.category)}
                    <span className="text-white font-semibold">{item.category}</span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-white/40 mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      {item.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      {item.readTime}
                    </div>
                  </div>

                  <h3 className="font-display font-semibold text-lg text-white mb-2 leading-tight line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-white/50 text-sm leading-relaxed mb-3 line-clamp-2">
                    {item.excerpt}
                  </p>

                  <button className="inline-flex items-center gap-2 text-[#f6c34b] font-semibold text-sm group-hover:gap-3 transition-all">
                    Lire la suite
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {regularNews.length === 0 && (
            <motion.div {...fadeInUp} className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 mb-4">
                <Tag size={32} className="text-white/30" />
              </div>
              <p className="text-xl text-white/50">Aucune actualité dans cette catégorie.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-2xl p-10 lg:p-14 text-white"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-6">
              <Calendar size={32} className="text-white" />
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl mb-4">
              Restez informés
            </h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Inscrivez-vous à notre newsletter pour recevoir nos actualités et événements directement dans votre boîte mail.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-5 py-3 rounded-full text-[#0f1a13] focus:outline-none focus:ring-2 focus:ring-[#c9a227]"
              />
              <button className="px-6 py-3 bg-[#c9a227] text-[#0f1a13] font-semibold rounded-full hover:bg-[#d4a829] transition-all hover:shadow-xl whitespace-nowrap">
                S'abonner
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}