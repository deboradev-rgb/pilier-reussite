import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Target, Eye, Heart, Users, TrendingUp, Calendar, ChevronRight, Star, Quote, Sparkles, Award, ChevronLeft, ChevronDown, Zap, X } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState, useEffect } from "react";

// Composant Modal pour les détails des actions
function ActionsDetailsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const actionsDetails = [
    {
      number: "①",
      title: "Excellence académique et personnelle",
      description: "Aider les étudiants à réussir leurs études.\nDévelopper leur discipline, leur vision et leur leadership.",
      color: "bg-[#1a6b3c]"
    },
    {
      number: "②",
      title: "Influence et impact",
      description: "Former les jeunes capables d'influencer leur environnement.\nDévelopper les leaders, entrepreneurs, modèles.",
      color: "bg-[#46b17f]"
    },
    {
      number: "③",
      title: "Transformation spirituelle",
      description: "Former des jeunes :\n• enracinés dans la parole\n• engagés dans la prière\n• passionnés pour Dieu\nPas seulement des fidèles, mais des disciples solides.",
      color: "bg-[#c9a227]"
    },
    {
      number: "④",
      title: "Communauté forte",
      description: "Construire une famille spirituelle.\nFavoriser des relations saines et solides.\nAfin que chaque jeune dise : « Ici, j'ai trouvé ma place »",
      color: "bg-[#8b4513]"
    }
  ];

  const formations = [
    "Entrepreneuriat",
    "Prise de parole en public",
    "Marketing digital",
    "Informatique"
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative max-w-2xl w-full max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-gray-100 bg-white">
          <h2 className="text-2xl font-display font-bold text-[#0f1a13]">
            Nos Actions Détaillées
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={24} className="text-[#6b6b6b]" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6 max-h-[calc(90vh-80px)]">
          <p className="text-[#6b6b6b] mb-4">
            Découvrez l'ensemble de nos programmes d'accompagnement
          </p>

          <div className="space-y-4">
            {actionsDetails.map((action, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className={`w-10 h-10 ${action.color} rounded-full flex items-center justify-center flex-shrink-0 mt-1`}>
                  <span className="text-white font-bold text-sm">{action.number}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-[#0f1a13] mb-2 text-lg">{action.title}</h4>
                  <p className="text-[#6b6b6b] text-sm leading-relaxed whitespace-pre-line">
                    {action.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="pt-4 border-t border-gray-100"
          >
            <h4 className="font-semibold text-[#0f1a13] mb-4 text-lg">📚 Nos Formations</h4>
            <div className="grid grid-cols-2 gap-3">
              {formations.map((formation, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#1a6b3c] rounded-full"></div>
                  <span className="text-sm text-[#6b6b6b]">{formation}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="pt-4 text-center"
          >
            <Link
              to="/contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a6b3c] text-white rounded-full hover:bg-[#2d8659] transition-all"
            >
              Rejoindre un programme
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

// Composant pour l'image avec modal de zoom
function ZoomableImage({ src, alt, className }) {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <motion.div
        className="cursor-pointer overflow-hidden h-full"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        onClick={() => setIsZoomed(true)}
      >
        <ImageWithFallback
          src={src}
          alt={alt}
          className={`w-full h-full object-cover ${className}`}
        />
      </motion.div>

      {isZoomed && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-md cursor-pointer"
          onClick={() => setIsZoomed(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative max-w-5xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={src}
              alt={alt}
              className="w-full h-auto max-h-[90vh] object-contain rounded-2xl"
            />
            <button
              onClick={() => setIsZoomed(false)}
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

// Composant pour les images animées (carrousel pour images multiples)
function AnimatedImageGroup({ images, alt }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [images.length]);

  return (
    <>
      <motion.div
        className="relative w-full h-full cursor-pointer overflow-hidden"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        onClick={() => setIsZoomed(true)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            <ImageWithFallback
              src={images[currentIndex]}
              alt={`${alt} - ${currentIndex + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-white w-3' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </motion.div>

      {isZoomed && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-md cursor-pointer"
          onClick={() => setIsZoomed(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative max-w-5xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[currentIndex]}
              alt={alt}
              className="w-full h-auto max-h-[90vh] object-contain rounded-2xl"
            />
            
            {images.length > 1 && (
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
                  }}
                  className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <ChevronLeft size={24} className="text-white" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex((prev) => (prev + 1) % images.length);
                  }}
                  className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <ChevronRight size={24} className="text-white" />
                </button>
              </div>
            )}
            
            <button
              onClick={() => setIsZoomed(false)}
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

function AnimatedActions() {
  const [currentAction, setCurrentAction] = useState(0);

  const actions = [
    {
      title: "Entrepreneuriat",
      description: "Accompagnement des jeunes dans la création et le développement de leurs projets entrepreneuriaux.",
      impact: "120+ jeunes accompagnés",
      color: "from-[#1a6b3c] to-[#2d8659]",
      images: ["/src/assets/maman.jpeg", "/src/assets/propos.jpeg"]
    },
    {
      title: "Développement Spirituel",
      description: "Formations et accompagnement pour un développement spirituel équilibré et authentique.",
      impact: "250+ participants",
      color: "from-[#c9a227] to-[#d4a829]",
      images: ["/src/assets/spirituel.jpeg"]
    },
    {
      title: "Leadership & Formation",
      description: "Programmes de renforcement des capacités pour les futurs leaders de demain.",
      impact: "180+ formés",
      color: "from-[#8b4513] to-[#a0522d]",
      images: ["/src/assets/parakou6.jpeg", "/src/assets/parakou10.jpeg", "/src/assets/etudient.jpeg"]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAction((prev) => (prev + 1) % actions.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="grid lg:grid-cols-3 gap-8">
        {actions.map((action, index) => {
          const isActive = index === currentAction;

          return (
            <motion.div
              key={action.title}
              className="relative"
              animate={{
                scale: isActive ? 1.05 : 1,
                opacity: isActive ? 1 : 0.7,
                y: isActive ? 0 : 20
              }}
              transition={{
                duration: 0.8,
                ease: "easeInOut"
              }}
            >
              <motion.div
                className={`group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer ${
                  isActive ? 'ring-4 ring-[#1a6b3c]/30' : ''
                }`}
                whileHover={{ y: -8, scale: isActive ? 1.07 : 1.01 }}
                animate={{
                  boxShadow: isActive
                    ? '0 25px 50px -12px rgba(26, 107, 60, 0.25)'
                    : '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {action.images.length === 1 ? (
                    <ZoomableImage
                      src={action.images[0]}
                      alt={action.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <AnimatedImageGroup
                      images={action.images}
                      alt={action.title}
                    />
                  )}
                  <div className={`absolute inset-0 bg-gradient-to-t ${action.color} opacity-40`} />
                  <motion.div
                    className="absolute top-4 right-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full z-20"
                    animate={{
                      scale: isActive ? [1, 1.1, 1] : 1
                    }}
                    transition={{
                      duration: 2,
                      repeat: isActive ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                  >
                    <span className="text-sm font-semibold text-[#0f1a13]">{action.impact}</span>
                  </motion.div>

                  {isActive && (
                    <motion.div
                      className="absolute top-4 left-4 w-3 h-3 bg-[#c9a227] rounded-full z-20"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    />
                  )}
                </div>
                <div className="p-8">
                  <motion.h3
                    className={`font-display font-bold text-2xl mb-3 ${
                      isActive ? 'text-[#1a6b3c]' : 'text-[#0f1a13]'
                    }`}
                    animate={{
                      color: isActive ? '#1a6b3c' : '#0f1a13'
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {action.title}
                  </motion.h3>
                  <motion.p
                    className="text-[#6b6b6b] leading-relaxed mb-6"
                    animate={{
                      opacity: isActive ? 1 : 0.8
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {action.description}
                  </motion.p>
                  <motion.div
                    animate={{
                      x: isActive ? [0, 5, 0] : 0
                    }}
                    transition={{
                      duration: 3,
                      repeat: isActive ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                  >
                    <Link
                      to="/actions"
                      className="inline-flex items-center gap-2 text-[#1a6b3c] font-semibold hover:gap-4 transition-all"
                    >
                      En savoir plus
                      <ArrowRight size={18} />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {actions.map((_, index) => (
          <motion.button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentAction ? 'bg-[#1a6b3c]' : 'bg-[#1a6b3c]/30'
            }`}
            animate={{
              scale: index === currentAction ? 1.2 : 1
            }}
            onClick={() => setCurrentAction(index)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  );
}

function AnimatedNews() {
  const [currentNews, setCurrentNews] = useState(0);

  const news = [
    {
      title: "Lancement du Programme d'Excellence 2026",
      category: "Formation",
      date: "12 Avril 2026",
      images: ["/src/assets/Eleve4.jpeg"]
    },
    {
      title: "Conférence sur l'Entrepreneuriat Jeune",
      category: "Événement",
      date: "25 Mars 2026",
      images: ["/src/assets/Participant.jpeg", "/src/assets/Parakouu.jpeg"]
    },
    {
      title: "Nouveau Partenariat avec l'Université d'Abomey-Calavi",
      category: "Partenariat",
      date: "18 Mars 2026",
      images: ["/src/assets/parakou6.jpeg"]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNews((prev) => (prev + 1) % news.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="grid md:grid-cols-3 gap-8">
        {news.map((item, index) => {
          const isActive = index === currentNews;

          return (
            <motion.article
              key={item.title}
              className="relative"
              animate={{
                scale: isActive ? 1.03 : 1,
                opacity: isActive ? 1 : 0.75,
                y: isActive ? 0 : 15
              }}
              transition={{
                duration: 0.7,
                ease: "easeInOut"
              }}
            >
              <motion.div
                className={`group bg-[#faf8f5] rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer ${
                  isActive ? 'ring-2 ring-[#c9a227]/50' : ''
                }`}
                whileHover={{ y: -6, scale: isActive ? 1.05 : 1.01 }}
                animate={{
                  boxShadow: isActive
                    ? '0 20px 40px -12px rgba(201, 162, 39, 0.15)'
                    : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {item.images.length === 1 ? (
                    <ZoomableImage
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <AnimatedImageGroup
                      images={item.images}
                      alt={item.title}
                    />
                  )}
                  <motion.div
                    className="absolute top-4 left-4 px-3 py-1.5 bg-[#c9a227] rounded-full z-20"
                    animate={{
                      scale: isActive ? [1, 1.1, 1] : 1
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: isActive ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                  >
                    <span className="text-sm font-semibold text-[#0f1a13]">{item.category}</span>
                  </motion.div>

                  {isActive && (
                    <motion.div
                      className="absolute top-4 right-4 w-2 h-2 bg-[#1a6b3c] rounded-full z-20"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    />
                  )}
                </div>
                <div className="p-6">
                  <motion.div
                    className="flex items-center gap-2 text-sm text-[#6b6b6b] mb-3"
                    animate={{
                      opacity: isActive ? 1 : 0.7
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Calendar size={16} />
                    {item.date}
                  </motion.div>
                  <motion.h3
                    className={`font-display font-semibold text-xl mb-3 leading-tight ${
                      isActive ? 'text-[#1a6b3c]' : 'text-[#0f1a13]'
                    }`}
                    animate={{
                      color: isActive ? '#1a6b3c' : '#0f1a13'
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {item.title}
                  </motion.h3>
                  <motion.div
                    animate={{
                      x: isActive ? [0, 3, 0] : 0
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: isActive ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                  >
                    <Link
                      to="/news"
                      className="inline-flex items-center gap-2 text-[#1a6b3c] font-semibold group-hover:gap-4 transition-all"
                    >
                      Lire la suite
                      <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.article>
          );
        })}
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {news.map((_, index) => (
          <motion.button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentNews ? 'bg-[#c9a227]' : 'bg-[#c9a227]/30'
            }`}
            animate={{
              scale: index === currentNews ? 1.2 : 1
            }}
            onClick={() => setCurrentNews(index)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  );
}

function RotatingFocusCards() {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showActionsModal, setShowActionsModal] = useState(false);

  const cards = [
    {
      icon: Eye,
      title: "NOTRE VISION",
      description: "Bâtir une génération de jeunes transformés par Christ, influent sur le campus et impactant la société.",
      gradient: "from-[#1a6b3c] to-[#2d8659]",
      iconColor: "text-[#c9a227]",
      textColor: "text-white"
    },
    {
      icon: Target,
      title: "NOTRE MISSION",
      description: "Faire du campus un terrain de mission et d'influence.",
      gradient: "from-[#c9a227] to-[#d4a829]",
      iconColor: "text-[#0f1a13]",
      textColor: "text-[#0f1a13]"
    },
    {
      icon: Zap,
      title: "Nos Actions",
      description: "Découvrez l'ensemble de nos programmes d'accompagnement",
      gradient: "from-[#8b4513] to-[#a0522d]",
      iconColor: "text-[#c9a227]",
      textColor: "text-white",
      hasDetails: true
    }
  ];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setFocusedIndex((prev) => (prev + 1) % cards.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [cards.length, isPaused]);

  const getPosition = (index) => {
    const diff = index - focusedIndex;
    if (diff === 0) return 0;
    if (diff === 1 || diff === -2) return 250;
    return -250;
  };

  const getScale = (index) => {
    return index === focusedIndex ? 1 : 0.8;
  };

  const getZIndex = (index) => {
    return index === focusedIndex ? 10 : 1;
  };

  const handleOpenModal = (e) => {
    e.stopPropagation();
    setShowActionsModal(true);
  };

  return (
    <>
      <div className="relative w-full max-w-4xl mx-auto overflow-hidden mb-20">
        <div className="relative h-96 flex items-center justify-center">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="absolute w-full max-w-sm"
              style={{ zIndex: getZIndex(index) }}
              onMouseEnter={() => {
                setFocusedIndex(index);
                setIsPaused(true);
              }}
              onMouseLeave={() => setIsPaused(false)}
              onClick={() => {
                setFocusedIndex(index);
                setIsPaused(true);
              }}
              animate={{
                x: getPosition(index),
                opacity: index === focusedIndex ? 1 : 0.2,
                scale: getScale(index),
              }}
              transition={{
                duration: 1.2,
                ease: "easeInOut"
              }}
            >
              <motion.div
                className={`group bg-gradient-to-br ${card.gradient} rounded-3xl p-6 lg:p-8 text-center shadow-2xl cursor-pointer relative overflow-hidden`}
                whileHover={{ scale: getScale(index) * 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {index === focusedIndex && (
                  <motion.div
                    className="absolute inset-0 bg-white/15 rounded-3xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                )}

                <motion.div
                  animate={{
                    scale: index === focusedIndex ? [1, 1.1, 1] : 1,
                    rotate: index === focusedIndex ? [0, 3, -3, 0] : 0
                  }}
                  transition={{
                    duration: index === focusedIndex ? 4 : 0,
                    repeat: index === focusedIndex ? Infinity : 0,
                    ease: "easeInOut"
                  }}
                >
                  <card.icon className={`mb-4 ${card.iconColor}`} size={40} />
                </motion.div>

                <motion.h3
                  className={`font-display font-bold text-2xl mb-3 ${card.textColor}`}
                  animate={{
                    textShadow: index === focusedIndex ? "0 0 20px rgba(201, 162, 39, 0.4)" : "none"
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {card.title}
                </motion.h3>

                <motion.p
                  className={`${card.textColor}/90 leading-relaxed text-sm whitespace-pre-line`}
                  animate={{
                    opacity: index === focusedIndex ? 1 : 0.5
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {card.description}
                </motion.p>

                {card.hasDetails && index === focusedIndex && (
                  <motion.button
                    onClick={handleOpenModal}
                    className="mt-4 inline-flex items-center gap-2 text-[#c9a227] hover:text-[#d4a829] transition-colors relative z-10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-sm font-medium">Voir les détails</span>
                    <ChevronDown size={16} />
                  </motion.button>
                )}

                {index === focusedIndex && (
                  <motion.div
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-[#c9a227] rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <ActionsDetailsModal 
        isOpen={showActionsModal} 
        onClose={() => setShowActionsModal(false)} 
      />
    </>
  );
}

// Composant Partenaires avec défilement automatique - LOGOS EN COULEURS
function PartnersSection() {
  const partners = [
    { name: "RIFI", logo: "/src/assets/rifi.png" },
    { name: "ESGIS", logo: "/src/assets/esgis.png" },
    { name: "LCS", logo: "/src/assets/lcs.png" }
  ];

  // Dupliquer les logos pour un défilement infini
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a] overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white mb-4">
            Nos Partenaires
          </h2>
          <div className="w-20 h-1 bg-[#c9a227] mx-auto rounded-full"></div>
          <p className="text-white/60 mt-4">
            Ils nous accompagnent dans notre mission
          </p>
        </motion.div>

        <div className="relative">
          {/* Gradient masks pour un effet de fondu sur les bords */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0f1a13] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#1a3a2a] to-transparent z-10 pointer-events-none"></div>
          
          {/* Carousel défilant */}
          <div className="overflow-hidden">
            <motion.div
              animate={{
                x: ["0%", "-50%"]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="flex gap-12 lg:gap-16 items-center"
              style={{ width: "fit-content" }}
            >
              {duplicatedPartners.map((partner, index) => (
                <motion.div
                  key={`${partner.name}-${index}`}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="flex-shrink-0 group cursor-pointer"
                >
                  <div className="w-32 h-32 lg:w-40 lg:h-40 bg-white/5 backdrop-blur-sm rounded-2xl flex items-center justify-center p-4 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <ImageWithFallback
                      src={partner.logo}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain group-hover:scale-105 transition-all duration-300"
                    />
                  </div>
                  <p className="text-center text-white/50 text-sm mt-3 font-medium group-hover:text-white/80 transition-colors">
                    {partner.name}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Indicateurs de défilement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex justify-center gap-2 mt-8"
        >
          <div className="w-2 h-2 rounded-full bg-[#c9a227]/40"></div>
          <div className="w-2 h-2 rounded-full bg-[#c9a227]/60"></div>
          <div className="w-4 h-2 rounded-full bg-[#c9a227]"></div>
          <div className="w-2 h-2 rounded-full bg-[#c9a227]/60"></div>
          <div className="w-2 h-2 rounded-full bg-[#c9a227]/40"></div>
        </motion.div>
      </div>
    </section>
  );
}

export function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    whileInView: { transition: { staggerChildren: 0.12 } }
  };

  const sectionFadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-120px" },
    transition: { duration: 0.75 }
  };

  const floatingMotion = {
    animate: { y: [0, -10, 0] },
    transition: { duration: 10, repeat: Infinity }
  };

  const values = [
    {
      icon: Users,
      title: "Personnel",
      description: "Développement intégral de la personne à travers l'excellence académique, la discipline et la formation du caractère."
    },
    {
      icon: TrendingUp,
      title: "Professionnel",
      description: "Accompagnement vers la réussite professionnelle avec des formations pratiques et un réseau d'opportunités."
    },
    {
      icon: Heart,
      title: "Spirituel",
      description: "Croissance spirituelle authentique fondée sur la Parole, la prière et l'engagement communautaire."
    }
  ];

  const testimonials = [
    {
      name: "Salim YR",
      role: "Participant au Programme",
      image: "/src/assets/Temoignage1.jpeg",
      text: "Ce programme a complètement transformé ma vision de la réussite. Grâce à l'accompagnement et aux formations, j'ai pu développer mon leadership et lancer mon projet professionnel.",
      rating: 5,
      achievement: "Top 10 Entrepreneur 2025"
    },
    {
      name: "Romaine",
      role: "Étudiante",
      image: "/src/assets/Temoignage2.jpeg",
      text: "Les valeurs d'excellence et de solidarité m'ont permis de grandir tant sur le plan personnel que professionnel. Je recommande vivement ce programme à tous les jeunes ambitieux.",
      rating: 5,
      achievement: "Meilleure étudiante 2025"
    },
    {
      name: "Sostène",
      role: "Jeune Leader",
      image: "/src/assets/Temoignage3.jpeg",
      text: "Une expérience unique qui m'a offert bien plus qu'une formation : un réseau, des mentors inspirants et une communauté bienveillante qui continue de me soutenir.",
      rating: 5,
      achievement: "Leadership Excellence Award"
    },
    {
      name: "Elisée Jesusdjlo",
      role: "Alumni",
      image: "/src/assets/Temoignage4.jpeg",
      text: "Les compétences en leadership acquises m'ont permis d'évoluer rapidement dans ma carrière professionnelle. Un programme transformateur !",
      rating: 5,
      achievement: "Promotion exceptionnelle"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const heroImages = [
    "/src/assets/Eleve1.jpeg",
    "/src/assets/Eleve3.jpeg",
    "/src/assets/Eleve4.jpeg",
    "/src/assets/Eleve5.jpeg"
  ];
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay, testimonials.length]);

  const nextTestimonial = () => {
    setAutoplay(false);
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setAutoplay(true), 10000);
  };

  const prevTestimonial = () => {
    setAutoplay(false);
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setAutoplay(true), 10000);
  };

  return (
    <div className="bg-[#faf8f5]">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a]">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #1a6b3c 1px, transparent 0)`,
            backgroundSize: '48px 48px'
          }} />
        </div>
        <motion.div
          {...floatingMotion}
          className="absolute -top-20 -left-10 w-56 h-56 rounded-full bg-[#c9a227]/20 blur-3xl"
        />
        <motion.div
          {...floatingMotion}
          className="absolute -bottom-24 right-10 w-72 h-72 rounded-full bg-[#1a6b3c]/15 blur-3xl"
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container mx-auto px-4 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-block mb-6 px-4 py-2 bg-[#1a6b3c]/10 rounded-full"
              >
                <span className="text-white font-semibold text-sm tracking-wide">
                  Excellence, Leadership, Foi
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6"
              >
                Un programme qui vous{" "}
                <span className="text-[#1a6b3c] relative">
                  accompagne
                  <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none">
                    <path d="M2 10C50 5 150 2 198 8" stroke="#c9a227" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                </span>
                {" "}dans vos choix pour l'avenir
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-xl text-[#e5e7eb] mb-10 leading-relaxed"
              >
                Bâtir une génération d'étudiants transformés, influents et autonomes à travers l'excellence académique, le leadership et les valeurs chrétiennes.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1a6b3c] text-white font-semibold rounded-full hover:bg-[#2d8659] transition-all hover:shadow-2xl hover:scale-105"
                >
                  Rejoindre le programme
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link
                  to="/donation"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#c9a227] text-[#0f1a13] font-semibold rounded-full hover:bg-[#d4a829] transition-all hover:shadow-2xl hover:scale-105"
                >
                  Faire un don
                  <Heart size={20} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                {heroImages.map((src, index) => (
                  <motion.div
                    key={src}
                    initial={false}
                    animate={{
                      opacity: index === currentHeroImage ? 1 : 0,
                      scale: index === currentHeroImage ? 1 : 1.04,
                      x: index === currentHeroImage ? 0 : 30
                    }}
                    transition={{ duration: 0.9, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <ImageWithFallback
                      src={src}
                      alt={`Étudiant ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13]/65 via-transparent to-transparent" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl"
                >
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="font-display font-bold text-3xl text-[#1a6b3c]">550+</div>
                      <div className="text-xs text-[#6b6b6b] mt-1">Étudiants</div>
                    </div>
                    <div>
                      <div className="font-display font-bold text-3xl text-[#c9a227]">25+</div>
                      <div className="text-xs text-[#6b6b6b] mt-1">Programmes</div>
                    </div>
                    <div>
                      <div className="font-display font-bold text-3xl text-[#8b4513]">8</div>
                      <div className="text-xs text-[#6b6b6b] mt-1">Ans d'impact</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentHeroImage(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentHeroImage ? 'bg-[#1a6b3c]' : 'bg-white/70 hover:bg-white'
                    }`}
                  />
                ))}
              </div>

              <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#c9a227] rounded-full blur-3xl opacity-20" />
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#1a6b3c] rounded-full blur-3xl opacity-20" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values - Section Essence */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...sectionFadeIn} className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-6">
              Nos Essences
            </h2>
          </motion.div>

          <RotatingFocusCards />

          <motion.div {...staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                {...fadeInUp}
                className="bg-[#faf8f5] rounded-2xl p-6 hover:shadow-lg group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="text-white" size={28} />
                </div>
                <h4 className="font-display font-semibold text-xl text-[#0f1a13] mb-2">
                  {value.title}
                </h4>
                <p className="text-[#6b6b6b] text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Actions */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-4">
                Nos Actions
              </h2>
              <p className="text-lg text-[#e5e7eb] max-w-2xl">
                Des programmes concrets qui transforment des vies et bâtissent l'avenir.
              </p>
            </div>
            <Link
              to="/actions"
              className="hidden lg:inline-flex items-center gap-2 text-[#1a6b3c] font-semibold hover:gap-4 transition-all"
            >
              Voir tout
              <ChevronRight size={20} />
            </Link>
          </motion.div>

          <AnimatedActions />

          <motion.div {...fadeInUp} className="text-center mt-12 lg:hidden">
            <Link
              to="/actions"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a6b3c] text-white font-semibold rounded-full hover:bg-[#2d8659] transition-all"
            >
              Découvrir toutes nos actions
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-4">
                Actualités & Événements
              </h2>
              <p className="text-lg text-[#e5e7eb]">
                Restez informés de nos dernières initiatives.
              </p>
            </div>
            <Link
              to="/news"
              className="hidden lg:inline-flex items-center gap-2 text-[#1a6b3c] font-semibold hover:gap-4 transition-all"
            >
              Toutes les actualités
              <ChevronRight size={20} />
            </Link>
          </motion.div>

          <AnimatedNews />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-20 right-10 w-96 h-96 bg-[#c9a227]/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-20 left-10 w-80 h-80 bg-[#1a6b3c]/10 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#c9a227]/10 rounded-full mb-6"
            >
              <Sparkles size={16} className="text-[#c9a227]" />
              <span className="text-[#c9a227] font-semibold text-sm">Témoignages</span>
            </motion.div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-4">
              Ils ont choisi l'excellence
            </h2>
            <p className="text-xl text-white/70">
              Découvrez les parcours inspirants de nos participants
            </p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, type: "spring", damping: 20 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-80 lg:h-full overflow-hidden">
                  <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13] via-transparent to-transparent lg:bg-gradient-to-r" />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute bottom-6 left-6 right-6"
                  >
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Award size={16} className="text-[#c9a227]" />
                        <span className="text-xs font-semibold text-[#0f1a13] uppercase tracking-wide">Accomplissement</span>
                      </div>
                      <p className="text-sm font-medium text-[#1a6b3c]">
                        {testimonials[currentTestimonial].achievement}
                      </p>
                    </div>
                  </motion.div>
                </div>

                <div className="p-8 lg:p-12">
                  <motion.div
                    initial={{ opacity: 0, rotate: -10 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-6"
                  >
                    <Quote size={48} className="text-[#c9a227]/30" />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg lg:text-xl text-[#0f1a13] leading-relaxed mb-6"
                  >
                    "{testimonials[currentTestimonial].text}"
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex gap-1 mb-6"
                  >
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-[#c9a227] text-[#c9a227]" />
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <h4 className="font-display font-bold text-2xl text-[#0f1a13]">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-[#6b6b6b] font-medium">
                      {testimonials[currentTestimonial].role}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all z-10"
            >
              <ChevronLeft size={24} className="text-[#1a6b3c]" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all z-10"
            >
              <ChevronRight size={24} className="text-[#1a6b3c]" />
            </motion.button>
          </div>

          <motion.div {...fadeInUp} className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setAutoplay(false);
                  setCurrentTestimonial(index);
                  setTimeout(() => setAutoplay(true), 10000);
                }}
                className={`transition-all duration-300 ${
                  currentTestimonial === index
                    ? "w-12 h-2 bg-[#c9a227] rounded-full"
                    : "w-2 h-2 bg-white/30 rounded-full hover:bg-white/50"
                }`}
              />
            ))}
          </motion.div>

          {/* Bouton Voir plus d'actualités */}
          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a227] text-[#0f1a13] font-semibold rounded-full hover:bg-[#d4a829] transition-all hover:shadow-2xl hover:scale-105"
            >
              Voir plus d'actualités
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-16 pt-8"
          >
            {[
              { value: "98%", label: "Satisfaction" },
              { value: "550+", label: "Participants" },
              { value: "25+", label: "Programmes" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-display font-bold text-3xl text-[#c9a227]">{stat.value}</div>
                <div className="text-sm text-white/60 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <PartnersSection />

      {/* Final CTA */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-[#1a6b3c] via-[#2d8659] to-[#1a6b3c] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div {...fadeInUp} className="max-w-4xl mx-auto text-center">
            <h2 className="font-display font-bold text-4xl lg:text-6xl mb-6">
              Joignez-vous à la révolution de l'excellence
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Ensemble, bâtissons une génération d'étudiants transformés, influents et autonomes qui façonneront l'avenir du Bénin et de l'Afrique.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a6b3c] font-semibold rounded-full hover:bg-[#faf8f5] transition-all hover:shadow-2xl hover:scale-105"
              >
                Nous rejoindre
                <Users size={20} />
              </Link>
              <Link
                to="/donation"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#c9a227] text-[#0f1a13] font-semibold rounded-full hover:bg-[#d4a829] transition-all hover:shadow-2xl hover:scale-105"
              >
                Soutenir notre cause
                <Heart size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}