import { motion } from "motion/react";
import { BookOpen, Video, Download, Clock, Users, Star, Edit, Check, User, Mail, Phone, Briefcase, Target, Heart, TrendingUp, Award } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useState } from "react";

export function Training() {
  const [registrationData, setRegistrationData] = useState({
    course: "",
    name: "",
    email: "",
    phone: "",
    motivation: ""
  });

  const [modalStates, setModalStates] = useState({
    register: false,
    name: false,
    email: false,
    phone: false,
    motivation: false
  });

  const [tempValues, setTempValues] = useState({
    course: "",
    name: "",
    email: "",
    phone: "",
    motivation: ""
  });

  const handleModalSubmit = (field: string, value: string) => {
    setRegistrationData(prev => ({ ...prev, [field]: value }));
    setModalStates(prev => ({ ...prev, [field]: false }));
  };

  const handleCourseRegistration = (courseTitle: string) => {
    setRegistrationData(prev => ({ ...prev, course: courseTitle }));
    setTempValues(prev => ({ ...prev, course: courseTitle }));
    setModalStates(prev => ({ ...prev, register: true }));
  };

  const handleFinalSubmit = () => {
    alert(`Merci pour votre inscription à "${registrationData.course}" ! Nous vous contacterons bientôt pour finaliser votre inscription.`);
    setRegistrationData({ course: "", name: "", email: "", phone: "", motivation: "" });
    setModalStates(prev => ({ ...prev, register: false }));
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  // Images pour les formations
  const trainingImages = {
    entrepreneuriat: new URL('../../assets/parakouu.jpeg', import.meta.url).href,
    leadership: new URL('../../assets/parakou6.jpeg', import.meta.url).href,
    excellence: new URL('../../assets/Eleve6.jpeg', import.meta.url).href,
    communication: new URL('../../assets/parakou.jpeg', import.meta.url).href,
    marketing: new URL('../../assets/web.jpeg', import.meta.url).href,
    informatique: new URL('../../assets/Atelier.jpeg', import.meta.url).href,
    management: new URL('../../assets/parakou1.jpeg', import.meta.url).href,
    strategie: new URL('../../assets/parakou2.jpeg', import.meta.url).href,
    selfService: new URL('../../assets/Etudiant2.jpeg', import.meta.url).href,
    coaching: new URL('../../assets/Mariano.jpeg', import.meta.url).href,
    conseil: new URL('../../assets/Pr Brice.jpeg', import.meta.url).href,
    conquerants: new URL('../../assets/Spirituel.jpeg', import.meta.url).href,
    communicateur: new URL('../../assets/parakou3.jpeg', import.meta.url).href,
    batisseur: new URL('../../assets/parakou4.jpeg', import.meta.url).href,
    victorieux: new URL('../../assets/parakou5.jpeg', import.meta.url).href
  };

  // Formations Professionnelles
  const professionalCourses = [
    {
      title: "Entrepreneuriat",
      category: "Professionnelle",
      duration: "10 semaines",
      participants: "85+ inscrits",
      format: "Présentiel & En ligne",
      description: "De l'idée au lancement : apprenez les fondamentaux pour créer et développer votre entreprise.",
      image: trainingImages.entrepreneuriat,
      icon: Briefcase
    },
    {
      title: "Prise de Parole en Public",
      category: "Professionnelle",
      duration: "6 semaines",
      participants: "95+ inscrits",
      format: "Présentiel",
      description: "Maîtrisez l'art de communiquer efficacement et de captiver votre audience.",
      image: trainingImages.communication,
      icon: Target
    },
    {
      title: "Marketing Digital",
      category: "Professionnelle",
      duration: "8 semaines",
      participants: "110+ inscrits",
      format: "En ligne",
      description: "Stratégies digitales, réseaux sociaux, SEO et publicité en ligne pour booster votre visibilité.",
      image: trainingImages.marketing,
      icon: TrendingUp
    },
    {
      title: "Informatique & Développement Web",
      category: "Professionnelle",
      duration: "12 semaines",
      participants: "70+ inscrits",
      format: "Hybride",
      description: "Formation complète aux technologies web : HTML, CSS, JavaScript, React et Node.js.",
      image: trainingImages.informatique,
      icon: Award
    },
    {
      title: "Management & Leadership",
      category: "Professionnelle",
      duration: "8 semaines",
      participants: "65+ inscrits",
      format: "Présentiel",
      description: "Développez vos compétences en gestion d'équipe et leadership transformationnel.",
      image: trainingImages.management,
      icon: Users
    },
    {
      title: "Stratégie d'Entreprise",
      category: "Professionnelle",
      duration: "6 semaines",
      participants: "55+ inscrits",
      format: "En ligne",
      description: "Élaborez des stratégies gagnantes pour piloter votre entreprise vers la réussite.",
      image: trainingImages.strategie,
      icon: Target
    },
    {
      title: "Self-Service & Autonomie",
      category: "Professionnelle",
      duration: "4 semaines",
      participants: "80+ inscrits",
      format: "En ligne",
      description: "Développez votre autonomie et apprenez à résoudre vos problèmes par vous-même.",
      image: trainingImages.selfService,
      icon: Users
    },
    {
      title: "Coaching Professionnel",
      category: "Professionnelle",
      duration: "5 semaines",
      participants: "45+ inscrits",
      format: "Individuel",
      description: "Accompagnement personnalisé pour atteindre vos objectifs professionnels.",
      image: trainingImages.coaching,
      icon: Star
    },
    {
      title: "Conseil & Consulting",
      category: "Professionnelle",
      duration: "6 semaines",
      participants: "40+ inscrits",
      format: "Hybride",
      description: "Techniques de conseil et accompagnement d'entreprise pour devenir consultant.",
      image: trainingImages.conseil,
      icon: Briefcase
    }
  ];

  // Formations Spirituelles
  const spiritualCourses = [
    {
      title: "Conquérants",
      category: "Spirituelle",
      duration: "6 semaines",
      participants: "120+ inscrits",
      format: "Présentiel & En ligne",
      description: "Formation pour développer une foi conquérante et un esprit de victoire.",
      image: trainingImages.conquerants,
      icon: Heart
    },
    {
      title: "Communicateur",
      category: "Spirituelle",
      duration: "5 semaines",
      participants: "95+ inscrits",
      format: "En ligne",
      description: "Apprenez à communiquer efficacement la parole et à toucher les cœurs.",
      image: trainingImages.communicateur,
      icon: Target
    },
    {
      title: "Bâtisseur",
      category: "Spirituelle",
      duration: "8 semaines",
      participants: "85+ inscrits",
      format: "Présentiel",
      description: "Formation pour bâtir des communautés solides et impactantes.",
      image: trainingImages.batisseur,
      icon: Users
    },
    {
      title: "Victorieux",
      category: "Spirituelle",
      duration: "6 semaines",
      participants: "110+ inscrits",
      format: "Hybride",
      description: "Vivez une vie de victoire et surmontez tous les défis avec foi.",
      image: trainingImages.victorieux,
      icon: Award
    }
  ];

  // Toutes les formations
  const allCourses = [...professionalCourses, ...spiritualCourses];

  const resources = [
    {
      type: "Video",
      title: "10 Clés du Succès Académique",
      category: "Académique",
      duration: "45 min"
    },
    {
      type: "Download",
      title: "Guide Pratique de l'Entrepreneur",
      category: "Entrepreneuriat",
      duration: "PDF - 52 pages"
    },
    {
      type: "Video",
      title: "Leadership au Service des Autres",
      category: "Leadership",
      duration: "1h 20min"
    },
    {
      type: "Download",
      title: "Modèles de Business Plan",
      category: "Entrepreneuriat",
      duration: "Pack DOCX"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-[#0f1a13] to-[#1a3a2a]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] text-white">
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.08, 0.15, 0.08]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-16 left-16 h-80 w-80 rounded-full bg-[#f6c34b]/6 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.06, 0.12, 0.06]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-16 right-16 h-72 w-72 rounded-full bg-[#46b17f]/5 blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-32 right-32 opacity-20"
          >
            <BookOpen size={32} className="text-[#f6c34b]" />
          </motion.div>
          <motion.div
            animate={{
              y: [0, 25, 0],
              x: [0, -15, 0],
              rotate: [0, -180, -360]
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-32 left-32 opacity-15"
          >
            <Video size={28} className="text-[#46b17f]" />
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
                className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl mb-6"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-[#f6c34b]"
                />
                Formation & Apprentissage
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
                Développez vos
                <span className="block bg-gradient-to-r from-[#f6c34b] via-[#46b17f] to-[#2d8659] bg-clip-text text-transparent">
                  Compétences d'Avenir
                </span>
              </h1>

              <p className="text-lg leading-8 text-white/80 mb-8">
                Accédez à un écosystème complet de formations de qualité, ressources pédagogiques interactives et accompagnement personnalisé pour booster votre carrière et votre développement personnel.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="rounded-2xl bg-white/5 backdrop-blur-xl p-4 text-center">
                  <BookOpen className="w-8 h-8 mx-auto mb-2 text-[#f6c34b]" />
                  <p className="text-2xl font-bold text-white">13+</p>
                  <p className="text-xs text-white/70">Formations</p>
                </div>
                <div className="rounded-2xl bg-white/5 backdrop-blur-xl p-4 text-center">
                  <Users className="w-8 h-8 mx-auto mb-2 text-[#46b17f]" />
                  <p className="text-2xl font-bold text-white">600+</p>
                  <p className="text-xs text-white/70">Apprenants</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#f6c34b] to-[#d4a829] px-8 py-4 text-base font-semibold text-[#0f1a13] shadow-xl shadow-[#f6c34b]/20 transition-all duration-300"
                >
                  Explorer les formations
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
                  className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
                >
                  <Download size={18} className="mr-2" />
                  Ressources gratuites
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
              <div className="relative h-96">
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 1, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-0 left-0 w-52 h-32 rounded-2xl bg-gradient-to-br from-[#f6c34b]/20 to-[#d4a829]/20 backdrop-blur-xl shadow-2xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#f6c34b] flex items-center justify-center flex-shrink-0">
                      <Briefcase size={20} className="text-[#0f1a13]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#f6c34b] font-medium mb-1">PROFESSIONNELLE</p>
                      <p className="text-sm text-white font-semibold line-clamp-2">Entrepreneuriat</p>
                      <p className="text-xs text-white/70">10 semaines</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, 12, 0],
                    rotate: [0, -1, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute top-20 right-0 w-48 h-28 rounded-2xl bg-gradient-to-br from-[#46b17f]/20 to-[#2d8659]/20 backdrop-blur-xl shadow-2xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#46b17f] flex items-center justify-center flex-shrink-0 mt-1">
                      <Heart size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[#46b17f] font-medium mb-1">SPIRITUELLE</p>
                      <p className="text-sm text-white font-semibold line-clamp-2">Conquérants</p>
                      <p className="text-xs text-white/70">6 semaines</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    rotate: [0, 0.5, 0]
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                  className="absolute bottom-0 left-8 w-56 h-36 rounded-2xl bg-gradient-to-br from-[#2d8659]/20 to-[#1a6b3c]/20 backdrop-blur-xl shadow-2xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#2d8659] flex items-center justify-center flex-shrink-0">
                      <Target size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[#2d8659] font-medium mb-1">PROFESSIONNELLE</p>
                      <p className="text-sm text-white font-semibold line-clamp-2">Marketing Digital</p>
                      <p className="text-xs text-white/70">8 semaines</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 grid grid-cols-3 gap-4"
              >
                <div className="text-center rounded-xl bg-white/5 backdrop-blur-xl p-3">
                  <p className="text-xl font-bold text-[#f6c34b]">95%</p>
                  <p className="text-xs text-white/70">Taux réussite</p>
                </div>
                <div className="text-center rounded-xl bg-white/5 backdrop-blur-xl p-3">
                  <p className="text-xl font-bold text-[#46b17f]">24/7</p>
                  <p className="text-xs text-white/70">Support</p>
                </div>
                <div className="text-center rounded-xl bg-white/5 backdrop-blur-xl p-3">
                  <p className="text-xl font-bold text-[#2d8659]">100%</p>
                  <p className="text-xs text-white/70">Certifiant</p>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -6, 0],
                  rotate: [0, 3, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 bg-gradient-to-r from-[#f6c34b] to-[#d4a829] text-[#0f1a13] px-4 py-2 rounded-full text-sm font-bold shadow-xl flex items-center gap-2"
              >
                <Star size={14} />
                Certifié
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Formations Professionnelles Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-6">
              Formations Professionnelles
            </h2>
            <p className="text-lg text-white/70">
              Des programmes structurés pour développer vos compétences professionnelles et booster votre carrière.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {professionalCourses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-[#faf8f5] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02] cursor-pointer dark:bg-[#0f1a13] dark:border dark:border-[#1a2c24]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13]/80 via-[#0f1a13]/20 to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#1a6b3c] rounded-full">
                    <span className="text-sm font-semibold text-white">{course.category}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-display font-bold text-xl text-white">
                      {course.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-[#6b6b6b] mb-6 leading-relaxed dark:text-white/70">
                    {course.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-[#6b6b6b] dark:text-white/60">
                      <Clock size={16} className="text-[#1a6b3c]" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#6b6b6b] dark:text-white/60">
                      <Users size={16} className="text-[#1a6b3c]" />
                      {course.participants}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#6b6b6b] dark:text-white/60">
                      <BookOpen size={16} className="text-[#1a6b3c]" />
                      {course.format}
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        onClick={() => handleCourseRegistration(course.title)}
                        className="w-full px-6 py-3 bg-[#1a6b3c] text-white font-semibold rounded-full hover:bg-[#2d8659] transition-all hover:shadow-lg"
                      >
                        S'inscrire
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Inscription à "{registrationData.course}"</DialogTitle>
                        <DialogDescription>
                          Remplissez ce formulaire pour vous inscrire à cette formation
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                            Nom complet
                          </label>
                          <Dialog open={modalStates.name} onOpenChange={(open) => setModalStates(prev => ({ ...prev, name: open }))}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                              >
                                <div className="flex items-center gap-3 w-full">
                                  <User size={16} className="text-[#1a6b3c]" />
                                  <span className={registrationData.name ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                                    {registrationData.name || "Cliquez pour saisir votre nom"}
                                  </span>
                                </div>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Nom complet</DialogTitle>
                                <DialogDescription>Saisissez votre nom et prénom</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <Input
                                  placeholder="Votre nom complet"
                                  value={tempValues.name}
                                  onChange={(e) => setTempValues(prev => ({ ...prev, name: e.target.value }))}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleModalSubmit('name', tempValues.name);
                                    }
                                  }}
                                />
                              </div>
                              <DialogFooter>
                                <Button
                                  onClick={() => handleModalSubmit('name', tempValues.name)}
                                  disabled={!tempValues.name.trim()}
                                  className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                                >
                                  <Check size={16} className="mr-2" />
                                  Valider
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <div>
                          <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                            Email
                          </label>
                          <Dialog open={modalStates.email} onOpenChange={(open) => setModalStates(prev => ({ ...prev, email: open }))}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#1a6b3c]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                              >
                                <div className="flex items-center gap-3 w-full">
                                  <Mail size={16} className="text-[#1a6b3c]" />
                                  <span className={registrationData.email ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                                    {registrationData.email || "Cliquez pour saisir votre email"}
                                  </span>
                                </div>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Adresse email</DialogTitle>
                                <DialogDescription>Saisissez votre adresse email valide</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <Input
                                  type="email"
                                  placeholder="votre@email.com"
                                  value={tempValues.email}
                                  onChange={(e) => setTempValues(prev => ({ ...prev, email: e.target.value }))}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleModalSubmit('email', tempValues.email);
                                    }
                                  }}
                                />
                              </div>
                              <DialogFooter>
                                <Button
                                  onClick={() => handleModalSubmit('email', tempValues.email)}
                                  disabled={!tempValues.email.trim() || !tempValues.email.includes('@')}
                                  className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                                >
                                  <Check size={16} className="mr-2" />
                                  Valider
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <div>
                          <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                            Téléphone
                          </label>
                          <Dialog open={modalStates.phone} onOpenChange={(open) => setModalStates(prev => ({ ...prev, phone: open }))}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#1a6b3c]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                              >
                                <div className="flex items-center gap-3 w-full">
                                  <Phone size={16} className="text-[#1a6b3c]" />
                                  <span className={registrationData.phone ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                                    {registrationData.phone || "Cliquez pour saisir votre téléphone"}
                                  </span>
                                </div>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Numéro de téléphone</DialogTitle>
                                <DialogDescription>Saisissez votre numéro de téléphone</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <Input
                                  type="tel"
                                  placeholder="+229 XX XX XX XX"
                                  value={tempValues.phone}
                                  onChange={(e) => setTempValues(prev => ({ ...prev, phone: e.target.value }))}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleModalSubmit('phone', tempValues.phone);
                                    }
                                  }}
                                />
                              </div>
                              <DialogFooter>
                                <Button
                                  onClick={() => handleModalSubmit('phone', tempValues.phone)}
                                  className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                                >
                                  <Check size={16} className="mr-2" />
                                  Valider
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <div>
                          <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                            Motivation
                          </label>
                          <Dialog open={modalStates.motivation} onOpenChange={(open) => setModalStates(prev => ({ ...prev, motivation: open }))}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#1a6b3c]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                              >
                                <div className="flex items-center gap-3 w-full">
                                  <Edit size={16} className="text-[#1a6b3c]" />
                                  <span className={registrationData.motivation ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                                    {registrationData.motivation ? "Motivation saisie" : "Cliquez pour expliquer votre motivation"}
                                  </span>
                                </div>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-lg">
                              <DialogHeader>
                                <DialogTitle>Votre motivation</DialogTitle>
                                <DialogDescription>Décrivez brièvement pourquoi vous souhaitez suivre cette formation</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <textarea
                                  placeholder="Expliquez votre motivation..."
                                  value={tempValues.motivation}
                                  onChange={(e) => setTempValues(prev => ({ ...prev, motivation: e.target.value }))}
                                  rows={4}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-[#1a6b3c] dark:bg-[#1a2c24] dark:border-[#2a3c34] dark:text-white"
                                />
                              </div>
                              <DialogFooter>
                                <Button
                                  onClick={() => handleModalSubmit('motivation', tempValues.motivation)}
                                  disabled={!tempValues.motivation.trim()}
                                  className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                                >
                                  <Check size={16} className="mr-2" />
                                  Valider
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                      <DialogFooter className="mt-6">
                        <Button
                          onClick={handleFinalSubmit}
                          disabled={!registrationData.name || !registrationData.email || !registrationData.phone || !registrationData.motivation}
                          className="w-full bg-[#1a6b3c] hover:bg-[#2d8659]"
                        >
                          Finaliser l'inscription
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formations Spirituelles Section */}
      <section className="py-20 lg:py-32 bg-[#faf8f5] dark:bg-[#0f1a13]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#0f1a13] mb-6 dark:text-white">
              Formations Spirituelles
            </h2>
            <p className="text-lg text-[#6b6b6b] dark:text-white/70">
              Des programmes pour renforcer votre foi et votre vie spirituelle.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {spiritualCourses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02] cursor-pointer dark:bg-[#0f1a13] dark:border dark:border-[#1a2c24]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a13]/80 via-[#0f1a13]/20 to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#c9a227] rounded-full">
                    <span className="text-sm font-semibold text-[#0f1a13]">{course.category}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-display font-bold text-xl text-white">
                      {course.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-[#6b6b6b] mb-6 leading-relaxed dark:text-white/70">
                    {course.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-[#6b6b6b] dark:text-white/60">
                      <Clock size={16} className="text-[#c9a227]" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#6b6b6b] dark:text-white/60">
                      <Users size={16} className="text-[#c9a227]" />
                      {course.participants}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#6b6b6b] dark:text-white/60">
                      <BookOpen size={16} className="text-[#c9a227]" />
                      {course.format}
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        onClick={() => handleCourseRegistration(course.title)}
                        className="w-full px-6 py-3 bg-[#c9a227] text-[#0f1a13] font-semibold rounded-full hover:bg-[#d4a829] transition-all hover:shadow-lg"
                      >
                        S'inscrire
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Inscription à "{registrationData.course}"</DialogTitle>
                        <DialogDescription>
                          Remplissez ce formulaire pour vous inscrire à cette formation
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                            Nom complet
                          </label>
                          <Dialog open={modalStates.name} onOpenChange={(open) => setModalStates(prev => ({ ...prev, name: open }))}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                              >
                                <div className="flex items-center gap-3 w-full">
                                  <User size={16} className="text-[#c9a227]" />
                                  <span className={registrationData.name ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                                    {registrationData.name || "Cliquez pour saisir votre nom"}
                                  </span>
                                </div>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Nom complet</DialogTitle>
                                <DialogDescription>Saisissez votre nom et prénom</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <Input
                                  placeholder="Votre nom complet"
                                  value={tempValues.name}
                                  onChange={(e) => setTempValues(prev => ({ ...prev, name: e.target.value }))}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleModalSubmit('name', tempValues.name);
                                    }
                                  }}
                                />
                              </div>
                              <DialogFooter>
                                <Button
                                  onClick={() => handleModalSubmit('name', tempValues.name)}
                                  disabled={!tempValues.name.trim()}
                                  className="bg-[#c9a227] hover:bg-[#d4a829] text-[#0f1a13]"
                                >
                                  <Check size={16} className="mr-2" />
                                  Valider
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <div>
                          <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                            Email
                          </label>
                          <Dialog open={modalStates.email} onOpenChange={(open) => setModalStates(prev => ({ ...prev, email: open }))}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#c9a227]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                              >
                                <div className="flex items-center gap-3 w-full">
                                  <Mail size={16} className="text-[#c9a227]" />
                                  <span className={registrationData.email ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                                    {registrationData.email || "Cliquez pour saisir votre email"}
                                  </span>
                                </div>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Adresse email</DialogTitle>
                                <DialogDescription>Saisissez votre adresse email valide</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <Input
                                  type="email"
                                  placeholder="votre@email.com"
                                  value={tempValues.email}
                                  onChange={(e) => setTempValues(prev => ({ ...prev, email: e.target.value }))}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleModalSubmit('email', tempValues.email);
                                    }
                                  }}
                                />
                              </div>
                              <DialogFooter>
                                <Button
                                  onClick={() => handleModalSubmit('email', tempValues.email)}
                                  disabled={!tempValues.email.trim() || !tempValues.email.includes('@')}
                                  className="bg-[#c9a227] hover:bg-[#d4a829] text-[#0f1a13]"
                                >
                                  <Check size={16} className="mr-2" />
                                  Valider
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <div>
                          <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                            Téléphone
                          </label>
                          <Dialog open={modalStates.phone} onOpenChange={(open) => setModalStates(prev => ({ ...prev, phone: open }))}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#c9a227]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                              >
                                <div className="flex items-center gap-3 w-full">
                                  <Phone size={16} className="text-[#c9a227]" />
                                  <span className={registrationData.phone ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                                    {registrationData.phone || "Cliquez pour saisir votre téléphone"}
                                  </span>
                                </div>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Numéro de téléphone</DialogTitle>
                                <DialogDescription>Saisissez votre numéro de téléphone</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <Input
                                  type="tel"
                                  placeholder="+229 XX XX XX XX"
                                  value={tempValues.phone}
                                  onChange={(e) => setTempValues(prev => ({ ...prev, phone: e.target.value }))}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleModalSubmit('phone', tempValues.phone);
                                    }
                                  }}
                                />
                              </div>
                              <DialogFooter>
                                <Button
                                  onClick={() => handleModalSubmit('phone', tempValues.phone)}
                                  className="bg-[#c9a227] hover:bg-[#d4a829] text-[#0f1a13]"
                                >
                                  <Check size={16} className="mr-2" />
                                  Valider
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <div>
                          <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                            Motivation
                          </label>
                          <Dialog open={modalStates.motivation} onOpenChange={(open) => setModalStates(prev => ({ ...prev, motivation: open }))}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#c9a227]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                              >
                                <div className="flex items-center gap-3 w-full">
                                  <Edit size={16} className="text-[#c9a227]" />
                                  <span className={registrationData.motivation ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                                    {registrationData.motivation ? "Motivation saisie" : "Cliquez pour expliquer votre motivation"}
                                  </span>
                                </div>
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-lg">
                              <DialogHeader>
                                <DialogTitle>Votre motivation</DialogTitle>
                                <DialogDescription>Décrivez brièvement pourquoi vous souhaitez suivre cette formation</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <textarea
                                  placeholder="Expliquez votre motivation..."
                                  value={tempValues.motivation}
                                  onChange={(e) => setTempValues(prev => ({ ...prev, motivation: e.target.value }))}
                                  rows={4}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-[#c9a227] dark:bg-[#1a2c24] dark:border-[#2a3c34] dark:text-white"
                                />
                              </div>
                              <DialogFooter>
                                <Button
                                  onClick={() => handleModalSubmit('motivation', tempValues.motivation)}
                                  disabled={!tempValues.motivation.trim()}
                                  className="bg-[#c9a227] hover:bg-[#d4a829] text-[#0f1a13]"
                                >
                                  <Check size={16} className="mr-2" />
                                  Valider
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                      <DialogFooter className="mt-6">
                        <Button
                          onClick={handleFinalSubmit}
                          disabled={!registrationData.name || !registrationData.email || !registrationData.phone || !registrationData.motivation}
                          className="w-full bg-[#c9a227] hover:bg-[#d4a829] text-[#0f1a13]"
                        >
                          Finaliser l'inscription
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-6">
              Ressources Gratuites
            </h2>
            <p className="text-lg text-white/70">
              Vidéos, guides et outils pour accompagner votre apprentissage.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group bg-[#faf8f5] rounded-2xl p-6 hover:shadow-xl transition-all flex items-start gap-4 dark:bg-[#0f1a13] dark:border dark:border-[#1a2c24]"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-xl flex items-center justify-center flex-shrink-0">
                  {resource.type === "Video" ? (
                    <Video className="text-white" size={24} />
                  ) : (
                    <Download className="text-white" size={24} />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-lg text-[#0f1a13] mb-2 dark:text-white">
                    {resource.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-[#6b6b6b] mb-3 dark:text-white/60">
                    <span className="px-2 py-1 bg-white rounded text-xs dark:bg-[#1a2c24]">{resource.category}</span>
                    <span>{resource.duration}</span>
                  </div>
                  <button className="text-[#1a6b3c] font-semibold text-sm group-hover:gap-2 inline-flex items-center gap-1 transition-all dark:text-[#46b17f]">
                    {resource.type === "Video" ? "Regarder" : "Télécharger"}
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-[#faf8f5] dark:bg-[#0f1a13]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-3xl p-12 lg:p-16 text-white"
          >
            <Star className="w-16 h-16 mx-auto mb-6 text-[#c9a227]" />
            <h2 className="font-display font-bold text-3xl lg:text-5xl mb-6">
              Commencez votre parcours d'apprentissage
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Inscrivez-vous dès aujourd'hui et rejoignez des centaines de jeunes en quête d'excellence.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <button className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a6b3c] font-semibold rounded-full hover:bg-[#faf8f5] transition-all hover:shadow-2xl hover:scale-105">
                  Nous contacter
                  <BookOpen size={20} />
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Nous contacter</DialogTitle>
                  <DialogDescription>
                    Vous avez des questions sur nos formations ? Contactez-nous !
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                      Nom complet
                    </label>
                    <Dialog open={modalStates.name} onOpenChange={(open) => setModalStates(prev => ({ ...prev, name: open }))}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#1a6b3c]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                        >
                          <div className="flex items-center gap-3 w-full">
                            <User size={16} className="text-[#1a6b3c]" />
                            <span className={registrationData.name ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                              {registrationData.name || "Cliquez pour saisir votre nom"}
                            </span>
                          </div>
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Nom complet</DialogTitle>
                          <DialogDescription>Saisissez votre nom et prénom</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <Input
                            placeholder="Votre nom complet"
                            value={tempValues.name}
                            onChange={(e) => setTempValues(prev => ({ ...prev, name: e.target.value }))}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleModalSubmit('name', tempValues.name);
                              }
                            }}
                          />
                        </div>
                        <DialogFooter>
                          <Button
                            onClick={() => handleModalSubmit('name', tempValues.name)}
                            disabled={!tempValues.name.trim()}
                            className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                          >
                            <Check size={16} className="mr-2" />
                            Valider
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div>
                    <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                      Email
                    </label>
                    <Dialog open={modalStates.email} onOpenChange={(open) => setModalStates(prev => ({ ...prev, email: open }))}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#1a6b3c]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                        >
                          <div className="flex items-center gap-3 w-full">
                            <Mail size={16} className="text-[#1a6b3c]" />
                            <span className={registrationData.email ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                              {registrationData.email || "Cliquez pour saisir votre email"}
                            </span>
                          </div>
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Adresse email</DialogTitle>
                          <DialogDescription>Saisissez votre adresse email valide</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <Input
                            type="email"
                            placeholder="votre@email.com"
                            value={tempValues.email}
                            onChange={(e) => setTempValues(prev => ({ ...prev, email: e.target.value }))}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleModalSubmit('email', tempValues.email);
                              }
                            }}
                          />
                        </div>
                        <DialogFooter>
                          <Button
                            onClick={() => handleModalSubmit('email', tempValues.email)}
                            disabled={!tempValues.email.trim() || !tempValues.email.includes('@')}
                            className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                          >
                            <Check size={16} className="mr-2" />
                            Valider
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div>
                    <label className="block font-medium text-[#0f1a13] mb-2 dark:text-white">
                      Message
                    </label>
                    <Dialog open={modalStates.motivation} onOpenChange={(open) => setModalStates(prev => ({ ...prev, motivation: open }))}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full px-4 py-3 h-auto justify-start text-left font-normal border-[#1a6b3c]/20 bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                        >
                          <div className="flex items-center gap-3 w-full">
                            <Edit size={16} className="text-[#1a6b3c]" />
                            <span className={registrationData.motivation ? "text-[#0f1a13] dark:text-white" : "text-[#6b6b6b]"}>
                              {registrationData.motivation ? "Message saisi" : "Cliquez pour saisir votre message"}
                            </span>
                          </div>
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                          <DialogTitle>Votre message</DialogTitle>
                          <DialogDescription>Décrivez votre demande ou question</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <textarea
                            placeholder="Votre message..."
                            value={tempValues.motivation}
                            onChange={(e) => setTempValues(prev => ({ ...prev, motivation: e.target.value }))}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-[#1a6b3c] dark:bg-[#1a2c24] dark:border-[#2a3c34] dark:text-white"
                          />
                        </div>
                        <DialogFooter>
                          <Button
                            onClick={() => handleModalSubmit('motivation', tempValues.motivation)}
                            disabled={!tempValues.motivation.trim()}
                            className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                          >
                            <Check size={16} className="mr-2" />
                            Valider
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
                <DialogFooter className="mt-6">
                  <Button
                    onClick={() => {
                      alert("Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.");
                      setRegistrationData({ course: "", name: "", email: "", phone: "", motivation: "" });
                    }}
                    disabled={!registrationData.name || !registrationData.email || !registrationData.motivation}
                    className="w-full bg-[#1a6b3c] hover:bg-[#2d8659]"
                  >
                    Envoyer le message
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </motion.div>
        </div>
      </section>
    </div>
  );
}