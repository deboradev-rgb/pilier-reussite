import { motion } from "motion/react";
import { Target, Eye, Users, Award, Heart, Lightbulb, TrendingUp, BookOpen } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function About() {
  const propos = new URL('../../assets/propos.jpeg', import.meta.url).href;
  const evenemt = new URL('../../assets/evenemt.jpeg', import.meta.url).href;
  const imageFx = new URL('../../assets/Image_fx.png', import.meta.url).href;
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  const values = [
    {
      icon: Heart,
      title: "Solidarité",
      description: "Nous cultivons un esprit d'entraide et de soutien mutuel. Chaque membre est valorisé et accompagné dans son parcours personnel et professionnel."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Nous recherchons constamment la qualité dans tous nos programmes. L'excellence n'est pas une destination mais un voyage quotidien."
    },
    {
      icon: Users,
      title: "Leadership",
      description: "Nous formons des leaders intègres qui transforment positivement leur environnement et inspirent les générations futures."
    },
    {
      icon: Lightbulb,
      title: "Foi",
      description: "Les valeurs chrétiennes guident nos actions et notre vision. Nous croyons en un développement holistique qui intègre la dimension spirituelle."
    }
  ];

  const stats = [
    { number: "550+", label: "Étudiants accompagnés" },
    { number: "25+", label: "Programmes actifs" },
    { number: "8", label: "Années d'expérience" },
    { number: "15+", label: "Partenaires stratégiques" }
  ];

  const team = [
    { name: "Coordination Nationale", role: "Direction & Stratégie" },
    { name: "Équipe Formations", role: "Programmes Académiques" },
    { name: "Équipe Spirituelle", role: "Accompagnement Spirituel" },
    { name: "Équipe Communication", role: "Médias & Relations Publiques" }
  ];

  return (
    <div className="bg-[#faf8f5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-[#06170f] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.14),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_22%)]" />
        <div className="pointer-events-none absolute top-16 left-0 h-72 w-72 rounded-full bg-[#46b17f]/30 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-10 h-64 w-64 rounded-full bg-[#f6c34b]/20 blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.9fr] items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/90 shadow-sm backdrop-blur">
                Pilier de la Réussite
              </span>
              <h1 className="mt-8 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
                Transformer la jeunesse béninoise
                <span className="block text-[#f6c34b]">par l'excellence, le leadership et la foi</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-white/80">
                Un accompagnement professionnel, moderne et inspirant, créé pour les jeunes qui veulent devenir des acteurs de changement et des leaders durables.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
                <a href="#values" className="inline-flex items-center justify-center rounded-full bg-[#f6c34b] px-8 py-3 text-base font-semibold text-[#0f1a13] shadow-lg shadow-[#f6c34b]/20 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-xl">
                  Découvrir notre vision
                </a>
                <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-base font-semibold text-white transition hover:bg-white/20">
                  Rejoindre l’aventure
                </a>
              </div>
              <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.slice(0, 2).map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">
                    <div className="text-3xl font-bold text-white">{stat.number}</div>
                    <div className="mt-1 text-sm text-white/70">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative"
            >
              <div className="rounded-[36px] border border-white/10 bg-white/5 p-1 shadow-2xl shadow-black/20 backdrop-blur-xl">
                <div className="overflow-hidden rounded-[32px] bg-[#0f1a13]">
                  <ImageWithFallback
                    src={propos}
                    alt="Equipe professionnelle en mentorat"
                    className="h-[520px] w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              </div>

              <div className="absolute -bottom-8 left-4 flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 text-sm text-white shadow-xl shadow-black/20 backdrop-blur">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f6c34b] text-[#0f1a13] font-bold">PR</div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/70">Programme phare</p>
                  <p className="text-sm font-semibold text-white">Leadership & Excellence</p>
                </div>
              </div>

              <div className="pointer-events-none absolute top-6 right-6 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-5xl lg:text-6xl text-[#1a6b3c] mb-2">
                  {stat.number}
                </div>
                <div className="text-[#6b6b6b] font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            <motion.div {...fadeInUp}>
              <div className="w-16 h-16 bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-2xl flex items-center justify-center mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#0f1a13] mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-[#6b6b6b] leading-relaxed mb-6">
                Accompagner les étudiants et jeunes professionnels du Bénin dans leur développement intégral à travers des programmes innovants d'excellence académique, de leadership et de formation spirituelle.
              </p>
              <p className="text-lg text-[#6b6b6b] leading-relaxed">
                Nous croyons que chaque jeune possède un potentiel unique qui, lorsqu'il est cultivé dans un environnement propice, peut transformer non seulement sa vie mais aussi celle de sa communauté et de son pays.
              </p>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={evenemt}
                  alt="Mission de Pilier de la Réussite"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#c9a227] rounded-full blur-3xl opacity-20" />
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              {...fadeInUp}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={imageFx}
                  alt="Vision de Pilier de la Réussite"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-[#1a6b3c] rounded-full blur-3xl opacity-20" />
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#c9a227] to-[#d4a829] rounded-2xl flex items-center justify-center mb-6">
                <Eye className="text-white" size={32} />
              </div>
              <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#0f1a13] mb-6">
                Notre Vision
              </h2>
              <p className="text-lg text-[#6b6b6b] leading-relaxed mb-6">
                Devenir la référence en matière d'accompagnement holistique de la jeunesse au Bénin et en Afrique de l'Ouest, formant des leaders intègres et transformateurs qui contribuent au développement durable de leurs nations.
              </p>
              <p className="text-lg text-[#6b6b6b] leading-relaxed">
                Nous aspirons à créer un écosystème où excellence académique, leadership éthique et spiritualité authentique se conjuguent pour produire des citoyens exemplaires et des agents de changement positif.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#0f1a13] mb-6">
              Nos Valeurs Fondamentales
            </h2>
            <p className="text-lg text-[#6b6b6b]">
              Les principes qui guident toutes nos actions et décisions au service de la jeunesse.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-[#faf8f5] rounded-3xl p-8 lg:p-10 hover:shadow-2xl transition-all hover:scale-[1.02]"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="text-white" size={32} />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#0f1a13] mb-4">
                  {value.title}
                </h3>
                <p className="text-[#6b6b6b] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History & Impact */}
      <section className="py-20 lg:py-32 bg-[#faf8f5]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#0f1a13] mb-6">
                Notre Histoire
              </h2>
              <p className="text-lg text-[#6b6b6b]">
                Huit années de transformation et d'impact au service de la jeunesse béninoise.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-xl flex items-center justify-center">
                    <BookOpen className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#0f1a13] mb-3">
                      2018 - Les Débuts
                    </h3>
                    <p className="text-[#6b6b6b] leading-relaxed">
                      Fondation de Pilier de la Réussite par l'AJECB avec une vision claire : accompagner les étudiants chrétiens dans leur excellence académique et leur développement spirituel.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#c9a227] to-[#d4a829] rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#0f1a13] mb-3">
                      2019-2022 - Expansion
                    </h3>
                    <p className="text-[#6b6b6b] leading-relaxed">
                      Élargissement des programmes pour inclure le leadership, l'entrepreneuriat et le mentorat. Croissance de 50 à plus de 300 participants actifs.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#8b4513] to-[#a0522d] rounded-xl flex items-center justify-center">
                    <Award className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#0f1a13] mb-3">
                      2023-2026 - Consolidation & Impact
                    </h3>
                    <p className="text-[#6b6b6b] leading-relaxed">
                      Reconnaissance nationale, partenariats stratégiques avec des universités et organisations internationales. Plus de 550 jeunes transformés et un réseau d'alumni influents.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Structure */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#0f1a13] mb-6">
              Notre Équipe
            </h2>
            <p className="text-lg text-[#6b6b6b]">
              Des professionnels passionnés et dévoués au service de la jeunesse.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#faf8f5] rounded-2xl p-6 text-center hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-full mx-auto mb-4" />
                <h3 className="font-display font-semibold text-lg text-[#0f1a13] mb-2">
                  {member.name}
                </h3>
                <p className="text-sm text-[#6b6b6b]">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
