import { motion, AnimatePresence } from "motion/react";
import { Video, FileText, Image as ImageIcon, Search, Filter, X, ChevronLeft, ChevronRight, Grid3x3 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

// Composant Modal pour afficher toutes les photos d'un album
function AlbumModal({ album, onClose }) {
  const [selectedImage, setSelectedImage] = useState(null);

  if (!album) return null;

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[80] bg-black/95 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        <div className="min-h-screen py-8 px-4 lg:px-8">
          {/* Header */}
          <div className="sticky top-0 flex justify-between items-center mb-8 bg-black/50 backdrop-blur-sm p-4 rounded-2xl z-10">
            <div>
              <h2 className="text-2xl font-display font-bold text-white">{album.title}</h2>
              <p className="text-white/60 text-sm mt-1">{album.description}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X size={24} className="text-white" />
            </button>
          </div>

          {/* Grille des photos */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {album.images.map((image, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.02 }}
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer shadow-lg"
                onClick={() => handleImageClick(image)}
              >
                <ImageWithFallback
                  src={image}
                  alt={`${album.title} - ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-8 text-center">
            <p className="text-white/50 text-sm">{album.images.length} photos</p>
          </div>
        </div>
      </div>

      {/* Modal pour afficher une photo en grand */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/98 backdrop-blur-md cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative max-w-6xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Photo"
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <X size={24} className="text-white" />
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}

// Composant Album Card
function AlbumCard({ album, onClick }) {
  const previewImages = album.images.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-[#faf8f5] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer dark:bg-[#0f1a13] dark:border dark:border-[#1a2c24]"
      onClick={onClick}
    >
      <div className="grid grid-cols-2 gap-1 aspect-square">
        {previewImages.map((image, idx) => (
          <div key={idx} className="overflow-hidden">
            <ImageWithFallback
              src={image}
              alt={`Aperçu ${idx + 1}`}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            />
          </div>
        ))}
        {previewImages.length < 4 && (
          <div className="bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] flex items-center justify-center">
            <ImageIcon size={24} className="text-white/50" />
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <div className="px-3 py-1 bg-[#1a6b3c]/10 rounded-full">
            <span className="text-xs font-semibold text-[#1a6b3c]">Album</span>
          </div>
          <span className="text-xs text-[#6b6b6b]">{album.date}</span>
        </div>
        <h3 className="font-display font-bold text-xl text-[#0f1a13] mb-2 dark:text-white">
          {album.title}
        </h3>
        <p className="text-[#6b6b6b] text-sm line-clamp-2 dark:text-white/70">
          {album.description}
        </p>
        <div className="mt-4 flex items-center gap-2 text-[#1a6b3c] text-sm font-medium">
          <Grid3x3 size={16} />
          <span>{album.images.length} photos</span>
        </div>
      </div>
    </motion.div>
  );
}

export function Mediatheque() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAlbum, setSelectedAlbum] = useState(null);

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  const filters = ["Tous", "Vidéos", "Articles", "Albums", "Publications"];

  // Images pour les albums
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
    new URL('../../assets/parakou11.jpeg', import.meta.url).href
  ];

  const elevesImages = [
    new URL('../../assets/Eleve1.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve2.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve3.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve4.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve5.jpeg', import.meta.url).href,
    new URL('../../assets/Eleve6.jpeg', import.meta.url).href
  ];

  const cijelImages = [
    new URL('../../assets/participant.jpeg', import.meta.url).href
  ];

  const partageImages = [
    new URL('../../assets/parakouu.jpeg', import.meta.url).href,
    new URL('../../assets/maman.jpeg', import.meta.url).href,
    new URL('../../assets/etudiant1.jpeg', import.meta.url).href,
    new URL('../../assets/Etudiant2.jpeg', import.meta.url).href
  ];

  const albums = [
    {
      title: "Formations Pilier de la Réussite",
      description: "Découvrez nos sessions de formation en graphisme IA, maintenance informatique, développement web et bien plus encore.",
      images: formationImages,
      date: "2024-2025"
    },
    {
      title: "Événements et Cérémonies",
      description: "Moments forts de nos cérémonies de remise d'attestations, séances photos avec les formateurs et participants.",
      images: evenementsImages,
      date: "2024-2025"
    },
    {
      title: "Marches de la Réussite avec les Élèves",
      description: "Séances inspirantes des marches de la réussite organisées avec les élèves pour les motiver vers l'excellence.",
      images: elevesImages,
      date: "2024-2025"
    },
    {
      title: "Lancement du Programme CIJEL 2025",
      description: "Cérémonie de lancement du programme CIJEL 2025 avec les participants et partenaires.",
      images: cijelImages,
      date: "2025"
    },
    {
      title: "Séances de Partage d'Expérience",
      description: "Moments d'échange et de partage d'expériences entre formateurs et participants.",
      images: partageImages,
      date: "2024-2025"
    }
  ];

  // ========== CONTENUS PAR CATÉGORIE ==========

  // VIDEOS
  const videos = [
    {
      type: "Vidéo",
      title: "Témoignage : Mon Parcours Entrepreneurial",
      description: "Découvrez le témoignage inspirant de Marie, jeune entrepreneure accompagnée par le programme.",
      thumbnail: formationImages[0],
      date: "15 Mars 2026",
      duration: "12 min",
      link: "#"
    },
    {
      type: "Vidéo",
      title: "Conférence : Leadership et Impact Social",
      description: "Replay de la conférence annuelle sur le leadership transformationnel.",
      thumbnail: evenementsImages[0],
      date: "5 Mars 2026",
      duration: "1h 45min",
      link: "#"
    },
    {
      type: "Vidéo",
      title: "Atelier : Gestion du Temps pour Étudiants",
      description: "Techniques pratiques pour optimiser votre temps et augmenter votre productivité.",
      thumbnail: partageImages[0],
      date: "12 Février 2026",
      duration: "35 min",
      link: "#"
    },
    {
      type: "Vidéo",
      title: "Formation : Prise de Parole en Public",
      description: "Apprenez les techniques pour maîtriser votre communication et convaincre votre auditoire.",
      thumbnail: formationImages[1],
      date: "25 Janvier 2026",
      duration: "28 min",
      link: "#"
    },
    {
      type: "Vidéo",
      title: "Table Ronde : L'Avenir de la Jeunesse Africaine",
      description: "Échange entre experts sur les opportunités et défis pour la jeunesse africaine.",
      thumbnail: evenementsImages[2],
      date: "10 Janvier 2026",
      duration: "52 min",
      link: "#"
    },
    {
      type: "Vidéo",
      title: "Masterclass : Marketing Digital",
      description: "Découvrez les stratégies gagnantes pour réussir votre communication en ligne.",
      thumbnail: partageImages[1],
      date: "5 Décembre 2025",
      duration: "45 min",
      link: "#"
    }
  ];

  // ARTICLES
  const articles = [
    {
      type: "Article",
      title: "Guide : Excellence Académique pour Étudiants",
      description: "Un guide complet avec des techniques éprouvées pour réussir vos études.",
      thumbnail: formationImages[1],
      date: "10 Mars 2026",
      duration: "Lecture 8 min",
      link: "#"
    },
    {
      type: "Article",
      title: "L'Entrepreneuriat Jeune au Bénin : État des Lieux",
      description: "Analyse approfondie des opportunités et défis pour les jeunes entrepreneurs.",
      thumbnail: partageImages[1],
      date: "5 Février 2026",
      duration: "Lecture 15 min",
      link: "#"
    },
    {
      type: "Article",
      title: "5 Clés pour Développer son Leadership",
      description: "Découvrez les compences essentielles pour devenir un leader inspirant.",
      thumbnail: evenementsImages[3],
      date: "20 Janvier 2026",
      duration: "Lecture 10 min",
      link: "#"
    },
    {
      type: "Article",
      title: "Comment Réussir son Orientation Professionnelle",
      description: "Guide pratique pour choisir la voie qui correspond à vos talents et aspirations.",
      thumbnail: formationImages[2],
      date: "15 Décembre 2025",
      duration: "Lecture 12 min",
      link: "#"
    },
    {
      type: "Article",
      title: "La Foi au Cœur de la Réussite",
      description: "Témoignages et réflexions sur le rôle de la spiritualité dans le parcours de vie.",
      thumbnail: evenementsImages[4],
      date: "1 Décembre 2025",
      duration: "Lecture 7 min",
      link: "#"
    },
    {
      type: "Article",
      title: "Les Soft Skills Recherchées par les Employeurs",
      description: "Découvrez les compétences comportementales qui font la différence sur le marché du travail.",
      thumbnail: partageImages[2],
      date: "20 Novembre 2025",
      duration: "Lecture 9 min",
      link: "#"
    }
  ];

  // ALBUMS (déjà définis plus haut)
  const albumsItems = albums.map(album => ({
    type: "Albums",
    title: album.title,
    description: album.description,
    thumbnail: album.images[0],
    date: album.date,
    duration: `${album.images.length} photos`,
    albumData: album
  }));

  // PUBLICATIONS
  const publications = [
    {
      type: "Publication",
      title: "Rapport Annuel 2025",
      description: "Bilan complet de nos activités et impact en 2025.",
      thumbnail: formationImages[2],
      date: "20 Février 2026",
      duration: "PDF - 38 pages",
      link: "#"
    },
    {
      type: "Publication",
      title: "Magazine : Excellence & Leadership",
      description: "Édition trimestrielle de notre magazine institutionnel.",
      thumbnail: formationImages[3],
      date: "15 Janvier 2026",
      duration: "PDF - 24 pages",
      link: "#"
    },
    {
      type: "Publication",
      title: "Brochure : Programme CIJEL 2025",
      description: "Présentation complète du programme CIJEL 2025.",
      thumbnail: cijelImages[0],
      date: "10 Décembre 2025",
      duration: "PDF - 16 pages",
      link: "#"
    },
    {
      type: "Publication",
      title: "Guide de l'Entrepreneur",
      description: "Toutes les étapes pour créer et développer son entreprise.",
      thumbnail: partageImages[3],
      date: "5 Décembre 2025",
      duration: "PDF - 52 pages",
      link: "#"
    },
    {
      type: "Publication",
      title: "Livre Blanc : Jeunesse et Développement",
      description: "Contribution aux réflexions sur le rôle de la jeunesse dans le développement.",
      thumbnail: evenementsImages[5],
      date: "15 Novembre 2025",
      duration: "PDF - 45 pages",
      link: "#"
    },
    {
      type: "Publication",
      title: "Newsletter : Spécial Rentrée 2025",
      description: "Toutes les actualités et programmes pour la rentrée.",
      thumbnail: formationImages[4],
      date: "1 Octobre 2025",
      duration: "PDF - 12 pages",
      link: "#"
    }
  ];

  // Tous les contenus mélangés pour l'affichage par défaut
  const allContents = [
    ...videos,
    ...articles,
    ...albumsItems,
    ...publications
  ];

  // Filtrage en fonction de la catégorie sélectionnée
  const getFilteredItems = () => {
    if (activeFilter === "Tous") {
      return allContents.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    let items = [];
    if (activeFilter === "Vidéos") items = videos;
    else if (activeFilter === "Articles") items = articles;
    else if (activeFilter === "Albums") items = albumsItems;
    else if (activeFilter === "Publications") items = publications;
    
    return items.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const filteredItems = getFilteredItems();

  const getIcon = (type) => {
    switch (type) {
      case "Vidéo":
        return <Video size={20} />;
      case "Article":
        return <FileText size={20} />;
      case "Albums":
        return <ImageIcon size={20} />;
      case "Publication":
        return <FileText size={20} />;
      default:
        return <FileText size={20} />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "Vidéo":
        return "from-red-500 to-red-600";
      case "Article":
        return "from-blue-500 to-blue-600";
      case "Albums":
        return "from-green-500 to-green-600";
      case "Publication":
        return "from-purple-500 to-purple-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const handleItemClick = (item) => {
    if (item.type === "Albums" && item.albumData) {
      setSelectedAlbum(item.albumData);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] text-white">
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
                className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl mb-6"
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

              <div className="grid grid-cols-4 gap-3 mb-8">
                <div className="rounded-2xl bg-white/5 backdrop-blur-xl p-3 text-center">
                  <Video className="w-6 h-6 mx-auto mb-1 text-[#f6c34b]" />
                  <p className="text-lg font-bold text-white">{videos.length}</p>
                  <p className="text-xs text-white/70">Vidéos</p>
                </div>
                <div className="rounded-2xl bg-white/5 backdrop-blur-xl p-3 text-center">
                  <FileText className="w-6 h-6 mx-auto mb-1 text-[#46b17f]" />
                  <p className="text-lg font-bold text-white">{articles.length}</p>
                  <p className="text-xs text-white/70">Articles</p>
                </div>
                <div className="rounded-2xl bg-white/5 backdrop-blur-xl p-3 text-center">
                  <ImageIcon className="w-6 h-6 mx-auto mb-1 text-[#2d8659]" />
                  <p className="text-lg font-bold text-white">{albums.length}</p>
                  <p className="text-xs text-white/70">Albums</p>
                </div>
                <div className="rounded-2xl bg-white/5 backdrop-blur-xl p-3 text-center">
                  <FileText className="w-6 h-6 mx-auto mb-1 text-[#c9a227]" />
                  <p className="text-lg font-bold text-white">{publications.length}</p>
                  <p className="text-xs text-white/70">Publications</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative"
            >
              <div className="relative h-96">
                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [0, 2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-0 left-0 w-48 h-32 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="relative h-full">
                    <ImageWithFallback src={formationImages[0]} alt="Vidéo" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
                        <Video size={20} className="text-white ml-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0], rotate: [0, -1, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute top-20 right-0 w-44 h-28 rounded-2xl bg-gradient-to-br from-[#f6c34b]/20 to-[#d4a829]/20 backdrop-blur-xl shadow-2xl p-4"
                >
                  <FileText className="w-6 h-6 text-[#f6c34b] mb-2" />
                  <p className="text-sm font-semibold text-white mb-1">Guide Excellence</p>
                  <p className="text-xs text-white/70">Lecture 8 min</p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [0, 1, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  className="absolute bottom-0 left-12 w-52 h-36 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="relative h-full">
                    <ImageWithFallback src={evenementsImages[0]} alt="Photo" className="w-full h-full object-cover" />
                  </div>
                </motion.div>
              </div>

              <motion.div
                animate={{ y: [0, -6, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-gradient-to-r from-[#f6c34b] to-[#d4a829] text-[#0f1a13] px-4 py-2 rounded-full text-sm font-bold shadow-xl"
              >
                {videos.length + articles.length + albums.length + publications.length} contenus
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search & Filter - Espace réduit (py-4 au lieu de py-12) */}
      <section className="py-4 bg-[#faf8f5] dark:bg-[#0f1a13] border-y border-white/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b6b]" size={20} />
              <input
                type="text"
                placeholder="Rechercher dans la médiathèque..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-[#1a6b3c] dark:bg-[#1a2c24] dark:text-white dark:focus:ring-[#46b17f]"
              />
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <Filter className="text-[#6b6b6b]" size={20} />
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2 rounded-full font-medium transition-all ${
                    activeFilter === filter
                      ? "bg-[#1a6b3c] text-white shadow-lg"
                      : "bg-white text-[#6b6b6b] hover:bg-[#faf8f5] dark:bg-[#1a2c24] dark:text-white/70 dark:hover:bg-[#2a3c34]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contenus Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-6">
              {activeFilter === "Tous" && "Tous nos contenus"}
              {activeFilter === "Vidéos" && "Nos Vidéos"}
              {activeFilter === "Articles" && "Nos Articles"}
              {activeFilter === "Albums" && "Nos Albums Photos"}
              {activeFilter === "Publications" && "Nos Publications"}
            </h2>
            <p className="text-lg text-white/70">
              {activeFilter === "Tous" && "Découvrez l'ensemble de nos ressources multimédia"}
              {activeFilter === "Vidéos" && "Des témoignages, conférences et formations en vidéo"}
              {activeFilter === "Articles" && "Des articles enrichissants sur nos domaines d'action"}
              {activeFilter === "Albums" && "Les moments forts de nos activités en images"}
              {activeFilter === "Publications" && "Rapports, magazines et guides à télécharger"}
            </p>
          </motion.div>

          <motion.div
            key={activeFilter + searchTerm}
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
                onClick={() => handleItemClick(item)}
                className={`group bg-[#faf8f5] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02] cursor-pointer dark:bg-[#0f1a13] dark:border dark:border-[#1a2c24] ${
                  item.type === "Albums" ? "cursor-pointer" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13]/80 via-transparent to-transparent" />

                  <div className={`absolute top-4 left-4 px-3 py-1.5 bg-gradient-to-r ${getTypeColor(item.type)} backdrop-blur-sm rounded-full flex items-center gap-2 shadow-lg`}>
                    {getIcon(item.type)}
                    <span className="text-sm font-semibold text-white">{item.type}</span>
                  </div>

                  <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full">
                    <span className="text-sm font-semibold text-white">{item.duration}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-sm text-[#6b6b6b] mb-2 dark:text-white/60">{item.date}</div>
                  <h3 className="font-display font-semibold text-xl text-[#0f1a13] mb-3 leading-tight dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-[#6b6b6b] leading-relaxed line-clamp-2 dark:text-white/70">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <motion.div {...fadeInUp} className="text-center py-20">
              <p className="text-xl text-white/70">Aucun contenu trouvé dans cette catégorie.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Album Modal */}
      <AlbumModal album={selectedAlbum} onClose={() => setSelectedAlbum(null)} />
    </div>
  );
}