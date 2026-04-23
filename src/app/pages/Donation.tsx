import { motion } from "motion/react";
import { Heart, Users, BookOpen, TrendingUp, Check, Shield, Lock, Edit, CreditCard, Smartphone, Wallet, Building } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState, useEffect } from "react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

export function Donation() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const images = [
    new URL("../../assets/etudiant.jpeg", import.meta.url).href,
    new URL("../../assets/etu.jpeg", import.meta.url).href
  ];
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");

  const [donationData, setDonationData] = useState({
    amount: "",
    name: "",
    email: "",
    phone: "",
    paymentMethod: ""
  });

  const [modalStates, setModalStates] = useState({
    amount: false,
    name: false,
    email: false,
    phone: false,
    payment: false
  });

  const [tempValues, setTempValues] = useState({
    amount: "",
    name: "",
    email: "",
    phone: "",
    paymentMethod: ""
  });

  const handleModalSubmit = (field: string, value: string) => {
    setDonationData(prev => ({ ...prev, [field]: value }));
    if (field === 'amount') {
      setSelectedAmount(parseInt(value) || null);
      setCustomAmount(value);
    }
    setModalStates(prev => ({ ...prev, [field]: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let paymentMethodText = "";
    switch (donationData.paymentMethod) {
      case "momopay":
        paymentMethodText = "MoMo Pay";
        break;
      case "paypal":
        paymentMethodText = "PayPal";
        break;
      case "bank":
        paymentMethodText = "Virement bancaire";
        break;
      default:
        paymentMethodText = donationData.paymentMethod;
    }
    alert(`Merci pour votre don de ${donationData.amount} FCFA !\nMode de paiement: ${paymentMethodText}\nNous vous contacterons bientôt pour finaliser le paiement.`);
    setDonationData({ amount: "", name: "", email: "", phone: "", paymentMethod: "" });
    setSelectedAmount(null);
    setCustomAmount("");
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  const amounts = [5000, 10000, 25000, 50000, 100000];

  const impacts = [
    {
      icon: BookOpen,
      amount: "5 000 FCFA",
      impact: "Finance du matériel pédagogique pour un étudiant"
    },
    {
      icon: Users,
      amount: "25 000 FCFA",
      impact: "Permet la participation d'un jeune à un atelier de formation"
    },
    {
      icon: Heart,
      amount: "50 000 FCFA",
      impact: "Soutient un entrepreneur dans le lancement de son projet"
    },
    {
      icon: TrendingUp,
      amount: "100 000 FCFA",
      impact: "Finance un programme complet pour 5 étudiants"
    }
  ];

  const benefits = [
    "Rapport d'impact trimestriel",
    "Invitation aux événements exclusifs",
    "Reconnaissance publique (si souhaité)"
  ];

  // Auto-cycle through images
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImageIndex(prev => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case "momopay":
        return <Smartphone size={20} />;
      case "paypal":
        return <Wallet size={20} />;
      case "bank":
        return <Building size={20} />;
      default:
        return <CreditCard size={20} />;
    }
  };

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case "momopay":
        return "MoMo Pay (MTN, Moov)";
      case "paypal":
        return "PayPal";
      case "bank":
        return "Virement bancaire";
      default:
        return method;
    }
  };

  return (
    <div className="bg-[#faf8f5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] text-white">
        {/* Emotional Background */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-20 h-72 w-72 rounded-full bg-[#f6c34b]/15 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.08, 0.15, 0.08]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-[#46b17f]/10 blur-3xl"
          />

          {/* Floating Hearts */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              rotate: [0, 10, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-32 right-32 opacity-20"
          >
            <Heart size={24} className="text-[#f6c34b]" />
          </motion.div>
          <motion.div
            animate={{
              y: [0, 15, 0],
              x: [0, -8, 0],
              rotate: [0, -8, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-40 left-40 opacity-15"
          >
            <Heart size={32} className="text-[#46b17f]" />
          </motion.div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="max-w-xl"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3 rounded-full bg-[#f6c34b]/10 px-4 py-2 text-sm font-medium text-[#f6c34b] backdrop-blur-xl mb-6"
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-[#f6c34b]"
                />
                Générosité & Impact
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
                Votre
                <span className="block bg-gradient-to-r from-[#f6c34b] via-[#d4a829] to-[#f6c34b] bg-clip-text text-transparent">
                  Générosité
                </span>
                Transforme des Vies
              </h1>

              <p className="text-lg leading-8 text-white/80 mb-8">
                Chaque don, aussi modeste soit-il, contribue à bâtir l'avenir de centaines de jeunes béninois et africains. Rejoignez notre communauté de bienfaiteurs et faites partie du changement.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-white/90">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 rounded-full bg-[#f6c34b] flex items-center justify-center"
                  >
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </motion.div>
                  <span>Impact immédiat et mesurable</span>
                </div>
                <div className="flex items-center gap-3 text-white/90">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1 }}
                    className="w-5 h-5 rounded-full bg-[#46b17f] flex items-center justify-center"
                  >
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </motion.div>
                  <span>Transparence totale sur l'utilisation des fonds</span>
                </div>
                <div className="flex items-center gap-3 text-white/90">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 2 }}
                    className="w-5 h-5 rounded-full bg-[#2d8659] flex items-center justify-center"
                  >
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </motion.div>
                  <span>Reconnaissance</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#f6c34b] to-[#d4a829] px-8 py-4 text-base font-semibold text-[#0f1a13] shadow-xl shadow-[#f6c34b]/20 transition-all duration-300"
                >
                  <Heart size={18} className="mr-2" />
                  Faire un don maintenant
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
                >
                  Voir l'impact
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              {/* Impact Visualization */}
              <div className="w-full h-full rounded-[32px] bg-white/5 p-2 shadow-2xl shadow-black/20 backdrop-blur-xl flex flex-col">
                <div className="overflow-hidden rounded-[28px] bg-[#0f1a13] flex-1 min-h-[500px]">
                  <motion.div
                    key={activeImageIndex}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.8 }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={images[activeImageIndex]}
                      alt={`Impact des dons - Image ${activeImageIndex + 1}`}
                      className="w-full h-full object-contain transition-transform duration-700 hover:scale-105"
                    />
                  </motion.div>
                </div>
                <div className="flex justify-center gap-2 mt-4 pb-4">
                  {images.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setActiveImageIndex(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === activeImageIndex
                          ? "w-8 bg-[#f6c34b]"
                          : "w-2 bg-white/30 hover:bg-white/60"
                      }`}
                      whileHover={{ scale: 1.2 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Donation Promise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-6 py-3">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Heart size={16} className="text-[#f6c34b]" />
            </motion.div>
            <span className="text-sm text-white/90 font-medium">100% des dons vont aux programmes</span>
          </div>
        </motion.div>
      </section>

      {/* Impact Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#0f1a13] mb-6">
              L'Impact de Votre Don
            </h2>
            <p className="text-lg text-[#6b6b6b]">
              Chaque contribution, quelle que soit sa taille, a un impact direct sur la vie d'un jeune.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impacts.map((item, index) => (
              <motion.div
                key={item.amount}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#faf8f5] rounded-3xl p-8 text-center hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="text-white" size={32} />
                </div>
                <div className="font-display font-bold text-2xl text-[#c9a227] mb-4">
                  {item.amount}
                </div>
                <p className="text-[#6b6b6b] leading-relaxed">
                  {item.impact}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start max-w-6xl mx-auto">
            {/* Form */}
            <motion.div {...fadeInUp} className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl">
              <h2 className="font-display font-bold text-3xl text-[#0f1a13] mb-8">
                Faire un don
              </h2>

              {/* Amount Selection */}
              <div className="mb-8">
                <label className="block font-semibold text-[#0f1a13] mb-4">
                  Choisissez un montant (FCFA)
                </label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {amounts.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => {
                        handleModalSubmit('amount', amount.toString());
                      }}
                      className={`px-4 py-3 rounded-xl font-semibold transition-all ${
                        selectedAmount === amount
                          ? "bg-[#1a6b3c] text-white shadow-lg scale-105"
                          : "bg-[#faf8f5] text-[#0f1a13] hover:bg-[#e8e5df]"
                      }`}
                    >
                      {amount.toLocaleString()}
                    </button>
                  ))}
                </div>

                <Dialog open={modalStates.amount} onOpenChange={(open) => setModalStates(prev => ({ ...prev, amount: open }))}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors"
                    >
                      <div className="flex items-center gap-3 w-full">
                        <Edit size={16} className="text-[#1a6b3c]" />
                        <span className={donationData.amount ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                          {donationData.amount ? `${parseInt(donationData.amount).toLocaleString()} FCFA` : "Autre montant personnalisé"}
                        </span>
                      </div>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Montant du don</DialogTitle>
                      <DialogDescription>
                        Saisissez le montant que vous souhaitez donner (en FCFA)
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input
                        type="number"
                        placeholder="Ex: 10000"
                        value={tempValues.amount}
                        onChange={(e) => setTempValues(prev => ({ ...prev, amount: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleModalSubmit('amount', tempValues.amount);
                          }
                        }}
                      />
                    </div>
                    <DialogFooter>
                      <Button
                        onClick={() => handleModalSubmit('amount', tempValues.amount)}
                        disabled={!tempValues.amount || parseInt(tempValues.amount) <= 0}
                        className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                      >
                        <Check size={16} className="mr-2" />
                        Valider
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Personal Info */}
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block font-medium text-[#0f1a13] mb-2">
                    Nom complet
                  </label>
                  <Dialog open={modalStates.name} onOpenChange={(open) => setModalStates(prev => ({ ...prev, name: open }))}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors"
                      >
                        <div className="flex items-center gap-3 w-full">
                          <Edit size={16} className="text-[#1a6b3c]" />
                          <span className={donationData.name ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                            {donationData.name || "Cliquez pour saisir votre nom"}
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
                  <label className="block font-medium text-[#0f1a13] mb-2">
                    Email
                  </label>
                  <Dialog open={modalStates.email} onOpenChange={(open) => setModalStates(prev => ({ ...prev, email: open }))}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors"
                      >
                        <div className="flex items-center gap-3 w-full">
                          <Edit size={16} className="text-[#1a6b3c]" />
                          <span className={donationData.email ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                            {donationData.email || "Cliquez pour saisir votre email"}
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

                <div>
                  <label className="block font-medium text-[#0f1a13] mb-2">
                    Téléphone
                  </label>
                  <Dialog open={modalStates.phone} onOpenChange={(open) => setModalStates(prev => ({ ...prev, phone: open }))}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors"
                      >
                        <div className="flex items-center gap-3 w-full">
                          <Edit size={16} className="text-[#1a6b3c]" />
                          <span className={donationData.phone ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                            {donationData.phone || "Cliquez pour saisir votre téléphone"}
                          </span>
                        </div>
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Numéro de téléphone</DialogTitle>
                        <DialogDescription>
                          Saisissez votre numéro de téléphone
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
              </div>

              {/* Payment Method - Updated with MoMo Pay, PayPal, Bancaire */}
              <div className="mb-8">
                <label className="block font-semibold text-[#0f1a13] mb-4">
                  Mode de paiement
                </label>
                <Dialog open={modalStates.payment} onOpenChange={(open) => setModalStates(prev => ({ ...prev, payment: open }))}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full px-4 py-3 h-auto justify-start text-left font-normal bg-[#faf8f5] hover:bg-[#f0ede7] transition-colors"
                    >
                      <div className="flex items-center gap-3 w-full">
                        {donationData.paymentMethod ? getPaymentMethodIcon(donationData.paymentMethod) : <CreditCard size={16} className="text-[#1a6b3c]" />}
                        <span className={donationData.paymentMethod ? "text-[#0f1a13]" : "text-[#6b6b6b]"}>
                          {donationData.paymentMethod ? getPaymentMethodLabel(donationData.paymentMethod) : "Cliquez pour choisir le mode de paiement"}
                        </span>
                      </div>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Mode de paiement</DialogTitle>
                      <DialogDescription>
                        Choisissez votre méthode de paiement préférée
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-3">
                      {/* MoMo Pay Option */}
                      <div
                        onClick={() => setTempValues(prev => ({ ...prev, paymentMethod: "momopay" }))}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          tempValues.paymentMethod === "momopay"
                            ? "border-[#1a6b3c] bg-[#1a6b3c]/5"
                            : "border-gray-200 hover:border-[#1a6b3c]/50"
                        }`}
                      >
                        <div className="w-12 h-12 bg-[#f6c34b]/10 rounded-xl flex items-center justify-center">
                          <Smartphone size={24} className="text-[#1a6b3c]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-[#0f1a13]">MoMo Pay</p>
                          <p className="text-sm text-[#6b6b6b]">Paiement mobile via MTN Money ou Moov Money</p>
                        </div>
                        {tempValues.paymentMethod === "momopay" && <Check size={20} className="text-[#1a6b3c]" />}
                      </div>

                      {/* PayPal Option */}
                      <div
                        onClick={() => setTempValues(prev => ({ ...prev, paymentMethod: "paypal" }))}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          tempValues.paymentMethod === "paypal"
                            ? "border-[#1a6b3c] bg-[#1a6b3c]/5"
                            : "border-gray-200 hover:border-[#1a6b3c]/50"
                        }`}
                      >
                        <div className="w-12 h-12 bg-[#f6c34b]/10 rounded-xl flex items-center justify-center">
                          <Wallet size={24} className="text-[#1a6b3c]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-[#0f1a13]">PayPal</p>
                          <p className="text-sm text-[#6b6b6b]">Paiement sécurisé international</p>
                        </div>
                        {tempValues.paymentMethod === "paypal" && <Check size={20} className="text-[#1a6b3c]" />}
                      </div>

                      {/* Virement Bancaire Option */}
                      <div
                        onClick={() => setTempValues(prev => ({ ...prev, paymentMethod: "bank" }))}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          tempValues.paymentMethod === "bank"
                            ? "border-[#1a6b3c] bg-[#1a6b3c]/5"
                            : "border-gray-200 hover:border-[#1a6b3c]/50"
                        }`}
                      >
                        <div className="w-12 h-12 bg-[#f6c34b]/10 rounded-xl flex items-center justify-center">
                          <Building size={24} className="text-[#1a6b3c]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-[#0f1a13]">Virement bancaire</p>
                          <p className="text-sm text-[#6b6b6b]">Transfert direct depuis votre compte bancaire</p>
                        </div>
                        {tempValues.paymentMethod === "bank" && <Check size={20} className="text-[#1a6b3c]" />}
                      </div>
                    </div>
                    <DialogFooter className="mt-6">
                      <Button
                        onClick={() => handleModalSubmit('paymentMethod', tempValues.paymentMethod)}
                        disabled={!tempValues.paymentMethod}
                        className="bg-[#1a6b3c] hover:bg-[#2d8659]"
                      >
                        <Check size={16} className="mr-2" />
                        Valider
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={!donationData.amount || !donationData.name || !donationData.email || !donationData.paymentMethod}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#1a6b3c] to-[#2d8659] text-white font-semibold rounded-full hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Heart size={20} />
                Confirmer le don
              </button>

              {/* Security Notice */}
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[#6b6b6b]">
                <Shield size={16} className="text-[#1a6b3c]" />
                Paiement 100% sécurisé et crypté
                <Lock size={16} className="text-[#1a6b3c]" />
              </div>
            </motion.div>

            {/* Info Sidebar */}
            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              {/* Why Donate */}
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <h3 className="font-display font-bold text-2xl text-[#0f1a13] mb-6">
                  Pourquoi faire un don ?
                </h3>
                <p className="text-[#6b6b6b] leading-relaxed mb-6">
                  Vos dons permettent de financer nos programmes de formation, d'accompagnement et de développement qui transforment la vie de centaines de jeunes chaque année.
                </p>
                <div className="aspect-video rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?w=600&q=80"
                    alt="Impact des dons"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-gradient-to-br from-[#1a6b3c] to-[#2d8659] rounded-3xl p-8 text-white">
                <h3 className="font-display font-bold text-2xl mb-6">
                  Avantages donateurs
                </h3>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="flex-shrink-0 mt-1 text-[#c9a227]" size={20} />
                      <span className="text-white/90">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Other Ways to Help */}
              <div className="bg-[#faf8f5] rounded-3xl p-8">
                <h3 className="font-display font-bold text-xl text-[#0f1a13] mb-4">
                  Autres façons d'aider
                </h3>
                <ul className="space-y-3 text-[#6b6b6b]">
                  <li>→ Devenir formateur</li>
                  <li>→ Partager nos contenus sur les réseaux sociaux</li>
                  <li>→ Proposer un partenariat institutionnel</li>
                  <li>→ Offrir des ressources matérielles</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}