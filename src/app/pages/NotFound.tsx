import { Link } from "react-router";
import { Home, Search } from "lucide-react";
import { motion } from "motion/react";

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#faf8f5] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
          className="mb-8"
        >
          <div className="font-display font-bold text-[180px] lg:text-[240px] leading-none text-[#1a6b3c] opacity-20">
            404
          </div>
        </motion.div>

        <h1 className="font-display font-bold text-4xl lg:text-6xl text-[#0f1a13] mb-6">
          Page non trouvée
        </h1>

        <p className="text-xl text-[#6b6b6b] mb-10 leading-relaxed">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1a6b3c] text-white font-semibold rounded-full hover:bg-[#2d8659] transition-all hover:shadow-2xl hover:scale-105"
          >
            <Home size={20} />
            Retour à l'accueil
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a6b3c] font-semibold rounded-full hover:bg-[#faf8f5] transition-all hover:shadow-xl hover:scale-105 dark:bg-[#0f1a13] dark:text-white dark:hover:bg-[#1a2c24]"
          >
            <Search size={20} />
            Nous contacter
          </Link>
        </div>

        <div className="mt-16 pt-8 dark:border-t dark:border-[#1a2c24]">
          <p className="text-[#6b6b6b] mb-4 dark:text-white/70">Pages populaires :</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/about" className="text-[#1a6b3c] hover:underline">À Propos</Link>
            <span className="text-[#6b6b6b]">•</span>
            <Link to="/actions" className="text-[#1a6b3c] hover:underline">Nos Actions</Link>
            <span className="text-[#6b6b6b]">•</span>
            <Link to="/training" className="text-[#1a6b3c] hover:underline">Formations</Link>
            <span className="text-[#6b6b6b]">•</span>
            <Link to="/donation" className="text-[#1a6b3c] hover:underline">Faire un don</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
