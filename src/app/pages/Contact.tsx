import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Clock, Edit, HelpCircle, Check, ChevronDown, Star, Zap, Shield, ArrowRight } from "lucide-react";
import { useState } from "react";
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
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [modalStates, setModalStates] = useState({
    name: false,
    email: false,
    phone: false,
    subject: false,
    message: false,
    faq: false
  });

  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  const [tempValues, setTempValues] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleModalSubmit = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setModalStates(prev => ({ ...prev, [field]: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const faqData = [
    {
      question: "Comment s'inscrire au programme Pilier de la Réussite ?",
      answer: "Pour vous inscrire, remplissez le formulaire de contact ci-dessus ou contactez-nous directement. Nous organiserons un entretien pour évaluer vos besoins et vous guider dans le processus d'inscription."
    },
    {
      question: "Quels sont les critères d'éligibilité ?",
      answer: "Notre programme s'adresse aux jeunes âgés de 16 à 30 ans, motivés et prêts à s'investir dans leur développement personnel et professionnel. Aucun diplôme n'est requis, seule la motivation compte."
    },
    {
      question: "Le programme est-il payant ?",
      answer: "Non, notre programme est entièrement gratuit. Nous croyons que l'éducation et l'accompagnement ne devraient pas être un privilège mais un droit accessible à tous."
    },
    {
      question: "Quelle est la durée du programme ?",
      answer: "La durée varie selon le parcours choisi : de 6 mois pour les formations courtes à 2 ans pour les programmes complets d'accompagnement professionnel."
    },
    {
      question: "Proposez-vous des formations en ligne ?",
      answer: "Oui, nous proposons des formations hybrides combinant apprentissage en ligne et sessions présentielles pour une meilleure flexibilité."
    },
    {
      question: "Comment devenir partenaire ou bénévole ?",
      answer: "Contactez-nous via le formulaire en sélectionnant 'Partenariat' ou 'Bénévolat' comme sujet. Nous serons ravis de discuter des possibilités de collaboration."
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-[#faf8f5]">
      <section className="relative py-24 bg-gradient-to-br from-[#0f1a13] via-[#1a2a1f] to-[#0f1a13] text-white overflow-hidden">
        {/* Dynamic Background */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.15, 0.1]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-0 left-0 h-96 w-96 rounded-full bg-[#f6c34b]/10 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.08, 0.12, 0.08]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#46b17f]/10 blur-3xl"
          />

          {/* Animated Grid */}
          <div className="absolute inset-0 opacity-5">
            <motion.div
              animate={{
                x: [0, 32, 0],
                y: [0, 32, 0]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '32px 32px'
              }}
            />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white/90 backdrop-blur-xl mb-8 dark:bg-[#0f1a13]/50 dark:text-white/90"

            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-[#f6c34b]"
              />
              Contact & Connexion
            </motion.div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#f6c34b] to-white">
                Parlons de votre
              </span>
              <span className="block bg-gradient-to-r from-[#46b17f] via-[#2d8659] to-[#46b17f] bg-clip-text text-transparent">
                Avenir Ensemble
              </span>
            </h1>

            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Que vous soyez un jeune en quête d'accompagnement, un partenaire potentiel ou simplement curieux de notre mission,
              nous sommes impatients d'échanger avec vous.
            </p>
          </motion.div>

          {/* Interactive Contact Preview */}
          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: MapPin,
                title: "Notre Siège",
                content: "Cotonou, Bénin",
                detail: "Quartier administratif",
                gradient: "from-[#46b17f] to-[#2d8659]",
                delay: 0
              },
              {
                icon: Phone,
                title: "Téléphone",
                content: "+229 65 65 31 31",
                detail: "Disponible 24/7",
                gradient: "from-[#f6c34b] to-[#d4a829]",
                delay: 0.1
              },
              {
                icon: Mail,
                title: "Email",
                content: "pilierdelareussite@gmail.com",
                detail: "Réponse sous 24h",
                gradient: "from-[#2d8659] to-[#1a6b3c]",
                delay: 0.2
              },
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: contact.delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -8,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                <div className="relative rounded-3xl bg-white/5 backdrop-blur-xl p-8 text-center shadow-2xl transition-all duration-500 hover:shadow-3xl hover:shadow-white/10 dark:bg-[#0f1a13]/50 dark:shadow-2xl dark:hover:shadow-3xl dark:hover:shadow-white/10">

                  {/* Animated Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${contact.gradient} flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                  >
                    <contact.icon size={32} className="text-white" />
                  </motion.div>

                  <h3 className="font-display text-xl font-semibold text-white mb-2">
                    {contact.title}
                  </h3>

                  <p className="text-white/90 font-medium mb-1">
                    {contact.content}
                  </p>

                  <p className="text-white/60 text-sm">
                    {contact.detail}
                  </p>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f6c34b] to-[#d4a829] px-8 py-4 text-base font-semibold text-[#0f1a13] shadow-xl shadow-[#f6c34b]/20 transition-all duration-300"
            >
              <Send size={18} />
              Envoyer un message
              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.div>
            </motion.button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
         

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div {...fadeInUp}>
              <h2 className="font-display text-4xl font-bold text-[#0f1a13] mb-6">
                Envoyez-nous un message
              </h2>
              <p className="text-lg text-[#6b6b6b] mb-8 leading-relaxed">
                Remplissez le formulaire ci-dessous et notre équipe vous répondra dans les 24 heures.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#0f1a13] mb-2">
                      Nom complet
                    </label>
                    <Dialog open={modalStates.name} onOpenChange={(open) => setModalStates(prev => ({ ...prev, name: open }))}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                        >
                          <div className="flex items-center gap-3 w-full">
                            <Edit size={16} className="text-[#1a6b3c]" />
                            <span className={formData.name ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                              {formData.name || "Cliquez pour saisir votre nom"}
                            </span>
                          </div>
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Nom complet</DialogTitle>
                          <DialogDescription>
                            Saisissez votre nom et prénom
                          </DialogDescription>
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
                    <label className="block text-sm font-semibold text-[#0f1a13] mb-2">
                      Email
                    </label>
                    <Dialog open={modalStates.email} onOpenChange={(open) => setModalStates(prev => ({ ...prev, email: open }))}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                        >
                          <div className="flex items-center gap-3 w-full">
                            <Edit size={16} className="text-[#1a6b3c]" />
                            <span className={formData.email ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                              {formData.email || "Cliquez pour saisir votre email"}
                            </span>
                          </div>
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Adresse email</DialogTitle>
                          <DialogDescription>
                            Saisissez votre adresse email valide
                          </DialogDescription>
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
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0f1a13] mb-2">
                    Téléphone (optionnel)
                  </label>
                  <Dialog open={modalStates.phone} onOpenChange={(open) => setModalStates(prev => ({ ...prev, phone: open }))}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                      >
                        <div className="flex items-center gap-3 w-full">
                          <Edit size={16} className="text-[#1a6b3c]" />
                          <span className={formData.phone ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                            {formData.phone || "Cliquez pour saisir votre téléphone"}
                          </span>
                        </div>
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Numéro de téléphone</DialogTitle>
                        <DialogDescription>
                          Saisissez votre numéro de téléphone (optionnel)
                        </DialogDescription>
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
                  <label className="block text-sm font-semibold text-[#0f1a13] mb-2">
                    Sujet
                  </label>
                  <Dialog open={modalStates.subject} onOpenChange={(open) => setModalStates(prev => ({ ...prev, subject: open }))}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                      >
                        <div className="flex items-center gap-3 w-full">
                          <Edit size={16} className="text-[#1a6b3c]" />
                          <span className={formData.subject ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                            {formData.subject ? (
                              formData.subject === 'inscription' ? 'Inscription au programme' :
                              formData.subject === 'partenariat' ? 'Partenariat' :
                              formData.subject === 'benevolat' ? 'Bénévolat' :
                              formData.subject === 'don' ? 'Don' : 'Autre'
                            ) : "Cliquez pour sélectionner un sujet"}
                          </span>
                        </div>
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Sujet de votre message</DialogTitle>
                        <DialogDescription>
                          Sélectionnez le sujet de votre demande
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Select value={tempValues.subject} onValueChange={(value) => setTempValues(prev => ({ ...prev, subject: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez un sujet" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="inscription">Inscription au programme</SelectItem>
                            <SelectItem value="partenariat">Partenariat</SelectItem>
                            <SelectItem value="benevolat">Bénévolat</SelectItem>
                            <SelectItem value="don">Don</SelectItem>
                            <SelectItem value="autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <DialogFooter>
                        <Button
                          onClick={() => handleModalSubmit('subject', tempValues.subject)}
                          disabled={!tempValues.subject}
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
                  <label className="block text-sm font-semibold text-[#0f1a13] mb-2">
                    Message
                  </label>
                  <Dialog open={modalStates.message} onOpenChange={(open) => setModalStates(prev => ({ ...prev, message: open }))}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors dark:bg-[#0f1a13]/50 dark:hover:bg-[#1a2c24]/50 dark:text-white dark:border-[#1a2c24]"
                      >
                        <div className="flex items-center gap-3 w-full">
                          <Edit size={16} className="text-[#1a6b3c]" />
                          <span className={formData.message ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                            {formData.message ? "Message saisi" : "Cliquez pour saisir votre message"}
                          </span>
                        </div>
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Votre message</DialogTitle>
                        <DialogDescription>
                          Décrivez votre demande ou question en détail
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Textarea
                          placeholder="Écrivez votre message ici..."
                          value={tempValues.message}
                          onChange={(e) => setTempValues(prev => ({ ...prev, message: e.target.value }))}
                          rows={6}
                          className="resize-none"
                        />
                      </div>
                      <DialogFooter>
                        <Button
                          onClick={() => handleModalSubmit('message', tempValues.message)}
                          disabled={!tempValues.message.trim()}
                          className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                        >
                          <Check size={16} className="mr-2" />
                          Valider
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#1a6b3c] to-[#2d8659] text-white font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Envoyer le message
                </button>
              </form>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-video bg-[#e8e5df] relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126114.26330930394!2d2.3696336!3d6.3702928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10235768fcfb5eb7%3A0xd95e88bb4def5a!2sCotonou%2C%20Benin!5e0!3m2!1sfr!2s!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  />
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] text-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Clock size={24} className="text-[#d4af37]" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold">Horaires d'ouverture</h3>
                </div>

                <div className="space-y-3">
                  {[
                    { day: "Lundi - Vendredi", hours: "8h00 - 18h00" },
                    { day: "Samedi", hours: "9h00 - 14h00" },
                    { day: "Dimanche", hours: "Fermé" },
                  ].map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-3 last:border-0 dark:text-white/90">
                      <span className="text-white/90">{schedule.day}</span>
                      <span className="font-semibold text-[#d4af37]">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-gradient-to-br from-[#faf8f5] to-white dark:bg-gradient-to-br dark:from-[#0f1a13]/50 dark:to-[#1a2c24]/50 dark:text-white">
                <h3 className="font-display text-2xl font-semibold text-[#0f1a13] mb-4 dark:text-white">
                  Questions Fréquentes
                </h3>
                <p className="text-[#6b6b6b] mb-4 dark:text-white/70">
                  Avant de nous contacter, consultez notre FAQ qui répond aux questions les plus courantes.
                </p>
                <Dialog open={modalStates.faq} onOpenChange={(open) => setModalStates(prev => ({ ...prev, faq: open }))}>
                  <DialogTrigger asChild>
                    <Button className="inline-flex items-center gap-2 bg-[#1a6b3c] hover:bg-[#2d8659] text-white">
                      <HelpCircle size={16} />
                      Voir la FAQ
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
                    <DialogHeader className="pb-6 dark:border-b dark:border-[#1a2c24]">
                      <div className="space-y-3">
                        <motion.div
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4 }}
                        >
                          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-[#1a6b3c] to-[#2d8659] bg-clip-text text-transparent">
                            Questions Fréquentes
                          </DialogTitle>
                          <DialogDescription className="text-base mt-2">
                            Trouvez rapidement les réponses à vos questions sur nos programmes et services
                          </DialogDescription>
                        </motion.div>
                      </div>
                    </DialogHeader>

                    <div className="overflow-y-auto flex-1 pr-4">
                      <div className="space-y-4 py-6">
                        {faqData.map((faq, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.08, duration: 0.4 }}
                            className="group"
                          >
                            <button
                              onClick={() => setExpandedFaqIndex(expandedFaqIndex === index ? null : index)}
                              className="w-full"
                            >
                              <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-[#faf8f5] to-white hover:shadow-lg dark:bg-gradient-to-br dark:from-[#0f1a13]/50 dark:to-[#1a2c24]/50 dark:hover:shadow-lg dark:shadow-white/10">
                                {/* Animated Background Gradient */}
                                <motion.div
                                  className="absolute inset-0 bg-gradient-to-r from-[#1a6b3c]/0 via-[#46b17f]/0 to-[#1a6b3c]/0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 dark:group-hover:opacity-10"
                                  animate={{
                                    backgroundPosition: expandedFaqIndex === index ? "200% 0" : "0% 0"
                                  }}
                                  transition={{ duration: 0.6 }}
                                />

                                <div className="relative p-5 flex items-start gap-4 cursor-pointer">
                                  {/* Icon Container */}
                                  <motion.div
                                    animate={{
                                      scale: expandedFaqIndex === index ? 1.1 : 1,
                                      rotate: expandedFaqIndex === index ? 360 : 0
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] flex items-center justify-center shadow-md"
                                  >
                                    <HelpCircle size={20} className="text-white" />
                                  </motion.div>

                                  {/* Question Title */}
                                  <div className="flex-1 text-left">
                                    <h4 className="font-semibold text-[#0f1a13] text-base leading-relaxed group-hover:text-[#1a6b3c] transition-colors">
                                      {faq.question}
                                    </h4>
                                  </div>

                                  {/* Chevron Icon */}
                                  <motion.div
                                    animate={{
                                      rotate: expandedFaqIndex === index ? 180 : 0
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-shrink-0 mt-1"
                                  >
                                    <ChevronDown size={20} className="text-[#1a6b3c]" />
                                  </motion.div>
                                </div>

                                {/* Answer Section */}
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{
                                    height: expandedFaqIndex === index ? "auto" : 0,
                                    opacity: expandedFaqIndex === index ? 1 : 0
                                  }}
                                  transition={{ duration: 0.3 }}
                                  className="overflow-hidden"
                                >
                                  <div className="bg-gradient-to-br from-[#1a6b3c]/2 to-[#46b17f]/2 px-5 py-4 dark:bg-gradient-to-br dark:from-[#1a6b3c]/5 dark:to-[#46b17f]/5">
                                    <div className="flex gap-3">
                                      <div className="flex-shrink-0 mt-1">
                                        <motion.div
                                          animate={{ scale: [1, 1.1, 1] }}
                                          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
                                        >
                                          <Zap size={16} className="text-[#c9a227]" />
                                        </motion.div>
                                      </div>
                                      <p className="text-[#6b6b6b] leading-relaxed text-sm">
                                        {faq.answer}
                                      </p>
                                    </div>
                                  </div>
                                </motion.div>
                              </div>
                            </button>
                          </motion.div>
                        ))}
                      </div>

                      {/* Footer CTA */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.4 }}
                        className="mt-8 mb-4 rounded-xl bg-gradient-to-r from-[#1a6b3c]/5 to-[#46b17f]/5 border border-[#1a6b3c]/20 p-5 text-center"
                      >
                        <p className="text-[#6b6b6b] text-sm mb-3">
                          Vous n'avez pas trouvé votre réponse ?
                        </p>
                        <div className="flex items-center justify-center gap-2 text-[#1a6b3c] font-semibold text-sm">
                          <Shield size={16} />
                          Contactez-nous directement via le formulaire ci-dessus
                          <ArrowRight size={16} />
                        </div>
                      </motion.div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}