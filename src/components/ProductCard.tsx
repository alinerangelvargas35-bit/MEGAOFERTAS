import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { motion } from "framer-motion";

export const ProductCard = ({ product }: { product: Product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link
        to={`/produto/${product.id}`}
        className="group block rounded-lg bg-card shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-square flex items-center justify-center bg-white">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
          />
          {/* Discount badge */}
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground font-body font-extrabold text-sm px-2.5 py-1 rounded-md animate-pulse-urgency">
            -{product.discount}%
          </span>
          {product.badge && (
            <span className="absolute top-2 right-2 bg-deal-hot text-secondary-foreground font-body font-bold text-xs px-2 py-1 rounded-md animate-flash-badge">
              {product.badge}
            </span>
          )}
          {product.unitsLeft <= 10 && (
            <span className="absolute bottom-2 left-2 bg-foreground/80 text-card font-body text-xs px-2 py-1 rounded-md">
              🔥 Restam {product.unitsLeft} un.
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4">
          <h3 className="font-body font-bold text-sm sm:text-base text-foreground line-clamp-2 leading-tight mb-1">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-deal-flash text-deal-flash" : "text-muted-foreground"}`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews})</span>
          </div>

          {/* Prices */}
          <div className="mb-3">
            <span className="text-xs text-muted-foreground line-through">
              R$ {product.oldPrice.toFixed(2).replace(".", ",")}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-display text-primary tracking-wide">
                R$ {product.price.toFixed(2).replace(".", ",")}
              </span>
            </div>
          </div>

          {/* CTA */}
          <button className="w-full py-2.5 rounded-md bg-primary text-primary-foreground font-body font-extrabold text-sm uppercase tracking-wider shadow-cta hover:brightness-110 transition-all">
            VER OFERTA 🔥
          </button>
        </div>
      </Link>
    </motion.div>
  );
};
