import { motion } from "motion/react";
import { Briefcase, Heart, Users, BookOpen, Target, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Actions() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  const actions = [
    {
      icon: Briefcase,
      title: "Entrepreneuriat Jeune",
      description: "Accompagnement des jeunes entrepreneurs dans la conception, le développement et le financement de leurs projets. Nous offrons des formations pratiques, du mentorat personnalisé et un accès à un réseau de professionnels et d'investisseurs.",
      impact: "120+ jeunes entrepreneurs accompagnés",
      achievements: [
        "50+ projets lancés avec succès",
        "25 jeunes ayant obtenu des financements",
        "Taux de survie de 75% après 2 ans"
      ],
      color: "from-[#1a6b3c] to-[#2d8659]",
      image: "https://images.unsplash.com/photo-1543579135-7da3425f2dd5?w=800&q=80"
    },
    {
      icon: Heart,
      title: "Développement Spirituel",
      description: "Programmes de formation et d'accompagnement spirituel basés sur les valeurs chrétiennes. Nous aidons les jeunes à construire une foi solide et authentique qui les guide dans tous les aspects de leur vie.",
      impact: "250+ participants aux programmes spirituels",
      achievements: [
        "Groupes de prière hebdomadaires",
        "Retraites spirituelles trimestrielles",
        "Mentorat spirituel individuel"
      ],
      color: "from-[#c9a227] to-[#d4a829]",
      image: "https://images.unsplash.com/photo-1689763408012-8aa7d2dcd3d0?w=800&q=80"
    },
    {
      icon: Users,
      title: "Leadership & Soft Skills",
      description: "Formation intensive aux compétences de leadership, communication, gestion d'équipe et intelligence émotionnelle. Nous préparons les futurs leaders à avoir un impact positif dans leurs communautés et organisations.",
      impact: "180+ leaders formés",
      achievements: [
        "Ateliers mensuels de leadership",
        "Programme de mentorat leadership",
        "Projets communautaires dirigés"
      ],
      color: "from-[#8b4513] to-[#a0522d]",
      image: "https://images.unsplash.com/photo-1694286080685-279d3b3c8dfb?w=800&q=80"
    },
    {
      icon: BookOpen,
      title: "Excellence Académique",
      description: "Soutien académique personnalisé, tutorat et ressources pédagogiques pour aider les étudiants à exceller dans leurs études. Sessions de révision, méthodologie de travail et orientation académique.",
      impact: "200+ étudiants soutenus",
      achievements: [
        "Tutorat dans 15+ disciplines",
        "Ateliers méthodologiques mensuels",
        "Taux de réussite de 92%"
      ],
      color: "from-[#2d8659] to-[#1a6b3c]",
      image: "https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?w=800&q=80"
    },
    {
      icon: Target,
      title: "Orientation & Insertion Professionnelle",
      description: "Accompagnement dans la définition de projet professionnel, préparation aux entretiens, rédaction de CV et mise en réseau avec des professionnels. Nous facilitons la transition études-emploi.",
      impact: "90+ jeunes insérés professionnellement",
      achievements: [
        "Job dating trimestriels",
        "Coaching carrière personnalisé",
        "Réseau de 100+ entreprises partenaires"
      ],
      color: "from-[#d4a829] to-[#c9a227]",
      image: "https://images.unsplash.com/photo-1688302528802-c9f5d5d56c5b?w=800&q=80"
    },
    {
      icon: TrendingUp,
      title: "Développement Personnel",
      description: "Programmes visant le développement global de la personnalité : confiance en soi, gestion du stress, définition d'objectifs, habitudes productives et épanouissement personnel.",
      impact: "300+ participants",
      achievements: [
        "Ateliers de développement personnel",
        "Coaching individuel disponible",
        "Communauté de soutien active"
      ],
      color: "from-[#1a6b3c] to-[#c9a227]",
      image: "https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?w=800&q=80"
    }
  ];

  return (
    <div className="bg-[#faf8f5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-[#0a1f0f] via-[#1a3a2a] to-[#0a1f0f] text-white">
        {/* Animated Background Elements */}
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
            className="absolute top-10 left-10 h-64 w-64 rounded-full bg-[#46b17f]/20 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-[#f6c34b]/15 blur-3xl"
          />
          <motion.div
            animate={{
              rotate: [0, 360]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full border border-white/5"
          />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative order-2 lg:order-1"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl mb-6"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="h-2 w-2 rounded-full bg-[#f6c34b]"
                />
                Actions & Impact
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
                Transformer des
                <span className="block bg-gradient-to-r from-[#f6c34b] via-[#46b17f] to-[#2d8659] bg-clip-text text-transparent">
                  Vies, Bâtir des
                </span>
                Avenirs
              </h1>

              <p className="text-lg leading-8 text-white/80 mb-8">
                Découvrez comment nos programmes concrets et nos actions sur le terrain transforment la réalité de centaines de jeunes béninois chaque jour.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  href="#actions"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#f6c34b] to-[#d4a829] px-8 py-4 text-base font-semibold text-[#0f1a13] shadow-xl shadow-[#f6c34b]/20 transition-all duration-300"
                >
                  Découvrir nos actions
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-2"
                  >
                    →
                  </motion.div>
                </motion.a>

                <motion.a
                  href="#impact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
                >
                  Voir notre impact
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative"
            >
              {/* Floating Action Cards */}
              <div className="relative h-96">
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 2, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-0 left-0 w-48 h-32 rounded-2xl bg-gradient-to-br from-[#f6c34b]/20 to-[#d4a829]/20 backdrop-blur-xl border border-white/10 shadow-2xl"
                >
                  <div className="p-4 h-full flex flex-col justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#f6c34b] flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-[#0f1a13]" />
                    </div>
                    <div>
                      <p className="text-xs text-white/70">Entrepreneuriat</p>
                      <p className="text-sm font-semibold text-white">120+ projets</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, 15, 0],
                    rotate: [0, -3, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute top-20 right-0 w-44 h-28 rounded-2xl bg-gradient-to-br from-[#46b17f]/20 to-[#2d8659]/20 backdrop-blur-xl border border-white/10 shadow-2xl"
                >
                  <div className="p-4 h-full flex flex-col justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#46b17f] flex items-center justify-center">
                      <Heart className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-white/70">Accompagnement</p>
                      <p className="text-sm font-semibold text-white">250+ jeunes</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 1, 0]
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                  className="absolute bottom-0 left-8 w-52 h-36 rounded-2xl bg-gradient-to-br from-[#2d8659]/20 to-[#1a6b3c]/20 backdrop-blur-xl border border-white/10 shadow-2xl"
                >
                  <div className="p-4 h-full flex flex-col justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#2d8659] flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-white/70">Leadership</p>
                      <p className="text-sm font-semibold text-white">180+ leaders</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Central Image */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative mt-8"
              >
                <div className="rounded-[32px] border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/20 backdrop-blur-xl">
                  <div className="overflow-hidden rounded-[28px] bg-[#0f1a13]">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1689763408012-8aa7d2dcd3d0?w=600&q=80"
                      alt="Actions de transformation"
                      className="h-64 w-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                </div>

                {/* Floating Badge */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-4 -right-4 bg-[#f6c34b] text-[#0f1a13] px-4 py-2 rounded-full text-sm font-bold shadow-xl"
                >
                  8 ans d'impact
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Actions Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-16 lg:space-y-24">
            {actions.map((action, index) => (
              <motion.div
                key={action.title}
                {...fadeInUp}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                    <ImageWithFallback
                      src={action.image}
                      alt={action.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-20`} />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#c9a227] rounded-full blur-3xl opacity-20" />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className={`w-16 h-16 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <action.icon className="text-white" size={32} />
                  </div>

                  <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#0f1a13] mb-4">
                    {action.title}
                  </h2>

                  <p className="text-lg text-[#6b6b6b] leading-relaxed mb-6">
                    {action.description}
                  </p>

                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a6b3c]/10 rounded-full mb-6">
                    <span className="font-semibold text-[#1a6b3c]">{action.impact}</span>
                  </div>

                  <div className="space-y-3">
                    {action.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2 flex-shrink-0" />
                        <p className="text-[#6b6b6b]">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-3xl p-12 lg:p-16 text-white"
          >
            <h2 className="font-display font-bold text-3xl lg:text-5xl mb-6">
              Participez à nos programmes
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Rejoignez des centaines de jeunes qui transforment leur avenir grâce à nos actions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a6b3c] font-semibold rounded-full hover:bg-[#faf8f5] transition-all hover:shadow-2xl hover:scale-105"
              >
                Nous rejoindre
                <Users size={20} />
              </a>
              <a
                href="/donation"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#c9a227] text-[#0f1a13] font-semibold rounded-full hover:bg-[#d4a829] transition-all hover:shadow-2xl hover:scale-105"
              >
                Soutenir nos actions
                <Heart size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
