import { Outlet, Link, useLocation } from "react-router";
import { Menu, X, Heart, Moon, Sun, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "next-themes";
import logo from "../../assets/LOGO-SABS-FOND (4).png";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Accueil" },
    { path: "/about", label: "À Propos" },
    { path: "/actions", label: "Nos Actions" },
    { path: "/training", label: "Formations" },
    { path: "/mediatheque", label: "Médiathèque" },
    { path: "/news", label: "Actualités" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-lg dark:bg-[#0f1a13]/95 dark:shadow-none"
            : "bg-white/40 backdrop-blur-md dark:bg-[#0f1a13]/80"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <nav className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Link to="/" className="flex items-center gap-2 group">
                <motion.div
                  animate={{
                    y: [0, -2, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-white to-white rounded-full flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 p-1"
                >
                  <img
                    src={logo}
                    alt="Logo Pilier de la Réussite"
                    className="w-full h-full object-contain rounded-full"
                  />
                </motion.div>
                
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden lg:flex items-center gap-1"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`relative px-4 py-2 font-medium text-[14px] transition-all duration-300 rounded-lg ${
                      location.pathname === link.path
                        ? "text-[#1a6b3c] bg-[#1a6b3c]/5"
                        : "text-[#0f1a13] hover:text-[#1a6b3c] hover:bg-[#1a6b3c]/5"
                    }`}
                  >
                    {link.label}
                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-4 right-4 h-1 bg-gradient-to-r from-[#1a6b3c] to-[#46b17f] rounded-full"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* Donation Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="hidden lg:flex items-center gap-3"
            >
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="inline-flex items-center justify-center rounded-full border border-[#1a6b3c]/20 bg-white/90 px-3 py-2 text-sm font-medium text-[#0f1a13] transition-all hover:bg-[#1a6b3c]/10 dark:border-[#d4a829]/30 dark:bg-[#0f1a13]/95 dark:text-white"
              >
                {mounted && theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <Link
                to="/donation"
                className="group px-6 py-2.5 bg-white/95 text-[#0f1a13] font-semibold rounded-full border border-[#dc2626]/20 hover:shadow-xl transition-all duration-300 hover:scale-105 dark:bg-[#1a6b3c] dark:text-white dark:border-transparent"
              >
                <motion.div
                  className="relative flex items-center gap-2"
                  whileHover={{ gap: 4 }}
                >
                  <Heart size={16} className="text-[#dc2626]" />
                  Faire un don
                </motion.div>
              </Link>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#0f1a13] hover:text-[#1a6b3c] dark:text-[#f8fafc] dark:hover:text-[#c9a227] transition-colors"
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </motion.div>
            </motion.button>
          </nav>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-xl border-t border-[#1a6b3c]/10"
            >
              <div className="container mx-auto px-4 py-6 space-y-3 dark:bg-[#0f1a13]/95">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                  >
                    <Link
                      to={link.path}
                      className={`block px-4 py-3 font-medium text-base rounded-lg transition-all duration-300 ${
                        location.pathname === link.path
                          ? "text-[#1a6b3c] bg-[#1a6b3c]/10 border-l-4 border-[#1a6b3c] dark:text-[#c9a227] dark:bg-[#111916]/80"
                          : "text-[#0f1a13] hover:bg-[#1a6b3c]/5 hover:text-[#1a6b3c] dark:text-[#e5e7eb] dark:hover:bg-[#1a6b3c]/10 dark:hover:text-[#c9a227]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.05 + 0.1, duration: 0.3 }}
                  className="pt-3"
                >
                  <button
                    type="button"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="mb-3 inline-flex items-center justify-center rounded-full border border-[#1a6b3c]/20 bg-white/90 px-4 py-2 text-sm font-medium text-[#0f1a13] transition-all hover:bg-[#1a6b3c]/10 dark:border-[#d4a829]/30 dark:bg-[#0f1a13]/95 dark:text-white"
                  >
                    {mounted && theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                    <span className="ml-2">{mounted && theme === "dark" ? "Clair" : "Sombre"}</span>
                  </button>
                  <Link
                    to="/donation"
                    className="block w-full text-center px-6 py-3 bg-white/95 text-[#0f1a13] font-semibold rounded-full border border-[#dc2626]/20 hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 dark:bg-[#1a6b3c] dark:text-white dark:border-transparent"
                  >
                    <Heart size={16} className="text-[#dc2626]" />
                    Faire un don
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 pt-20 lg:pt-24">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0f1a13] text-white">
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* About */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg p-1 flex-shrink-0"
                >
                  <img
                    src={logo}
                    alt="Logo Footer"
                    className="w-full h-full object-contain rounded-full"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="font-display font-bold text-lg text-white"
                >
                  Pilier de la Réussite
                </motion.div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Bâtir une génération d'étudiants transformés, influents et autonomes au Bénin et en Afrique.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold text-lg mb-6 text-[#c9a227]">
                Liens Rapides
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                    À Propos
                  </Link>
                </li>
                <li>
                  <Link to="/actions" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Nos Actions
                  </Link>
                </li>
                <li>
                  <Link to="/training" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Formations
                  </Link>
                </li>
                <li>
                  <Link to="/mediatheque" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Médiathèque
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-semibold text-lg mb-6 text-[#c9a227]">
                Contact
              </h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>Email: pilierdelareussite@gmail.com</li>
                <li>Tél: +229 65 65 31 31</li>
                <li>Cotonou, Bénin</li>
              </ul>
            </div>

            {/* Call to Action */}
            <div>
              <h4 className="font-display font-semibold text-lg mb-6 text-[#c9a227]">
                Rejoignez-nous
              </h4>
              <p className="text-gray-400 text-sm mb-4">
                Devenez acteur de la transformation de la jeunesse béninoise.
              </p>
              <Link
                to="/donation"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#1a6b3c] text-white font-semibold rounded-full hover:bg-[#2d8659] transition-all hover:shadow-lg"
              >
                <Heart size={18} />
                Soutenir
              </Link>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} Pilier de la Réussite . Tous droits réservés.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
                  Politique de confidentialité
                </a>
                <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
                  Mentions légales
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
