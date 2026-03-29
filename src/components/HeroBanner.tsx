import heroBanner from "@/assets/hero-banner.jpg";
import { CountdownTimer } from "./CountdownTimer";
import { motion } from "framer-motion";

const promoEnd = new Date(Date.now() + 8 * 3600000); // 8h from now

export const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden rounded-xl mx-2 sm:mx-0">
      <img
        src={heroBanner}
        alt="Super promoções"
        width={1920}
        height={800}
        className="w-full h-[320px] sm:h-[420px] object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-transparent flex items-center">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg space-y-4"
          >
            <span className="inline-block bg-deal-flash text-accent-foreground font-body font-extrabold text-xs sm:text-sm px-3 py-1 rounded-md animate-pulse-urgency">
              🐰 ESPECIAL DE PÁSCOA
            </span>
            <h1 className="text-4xl sm:text-6xl font-display text-card leading-none tracking-wider">
             OFERTAS INSANAS COM ATÉ 70% OFF 🔥
            </h1>
            <p className="text-card/80 font-body text-sm sm:text-base">
              Ovos de Páscoa e ovos infantis com preços <span className="font-extrabold text-deal-flash">imperdíveis!</span> Garanta antes que acabe!
            </p>
            <CountdownTimer endTime={promoEnd} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
