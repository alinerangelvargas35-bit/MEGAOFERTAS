import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "@/data/products";
import { Header } from "@/components/Header";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Star, ArrowLeft, ShieldCheck, Truck, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const promoEnd = new Date(Date.now() + 5 * 3600000);

const ProductPage = ({ setOpenCart }: any) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => String(p.id) === id);
  const { addToCart } = useCart();

  const handleBuyNow = () => {
    if (!product) return;

    addToCart(product);
    navigate("/checkout");
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header setOpenCart={setOpenCart} />
        <div className="container py-20 text-center">
          <p className="font-body text-lg text-muted-foreground">
            Produto não encontrado.
          </p>
          <Link
            to="/"
            className="text-primary font-body font-bold underline mt-4 inline-block"
          >
            Voltar às ofertas
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header setOpenCart={setOpenCart} />

      <main className="container py-6 max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-muted-foreground font-body text-sm mb-4 hover:text-primary transition"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative rounded-xl overflow-hidden bg-card shadow-card"
          >
            <img
              src={product.image}
              alt={product.name}
              width={600}
              height={600}
              className="w-full h-full object-contain bg-white"
            />

            <span className="absolute top-3 left-3 bg-primary text-primary-foreground font-body font-extrabold text-lg px-3 py-1 rounded-lg animate-pulse-urgency">
              -{product.discount}%
            </span>

            {product.badge && (
              <span className="absolute top-3 right-3 bg-deal-hot text-secondary-foreground font-body font-bold text-sm px-3 py-1 rounded-lg animate-flash-badge">
                {product.badge}
              </span>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h1 className="font-display text-3xl sm:text-4xl text-foreground tracking-wider leading-none">
              {product.name}
            </h1>

            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating)
                        ? "fill-deal-flash text-deal-flash"
                        : "text-muted-foreground"
                      }`}
                  />
                ))}
              </div>
              <span className="font-body text-sm text-muted-foreground">
                {product.rating} ({product.reviews} avaliações)
              </span>
            </div>

            <p className="font-body text-muted-foreground">
              {product.description}
            </p>

            <div className="bg-muted rounded-xl p-4 space-y-1">
              <span className="font-body text-sm text-muted-foreground line-through">
                De: R$ {product.oldPrice.toFixed(2).replace(".", ",")}
              </span>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl text-primary tracking-wider">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </span>

                <span className="bg-deal-badge text-deal-badge-foreground font-body font-bold text-xs px-2 py-0.5 rounded">
                  ECONOMIZE R$ {(product.oldPrice - product.price)
                    .toFixed(2)
                    .replace(".", ",")}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <CountdownTimer endTime={promoEnd} label="OFERTA ACABA EM:" />

              {product.unitsLeft <= 20 && (
                <div className="bg-primary/10 text-primary font-body font-bold text-sm px-4 py-2 rounded-lg animate-pulse-urgency">
                  Restam apenas {product.unitsLeft} unidades!
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-xl text-foreground tracking-wider">
                BENEFÍCIOS
              </h3>

              <ul className="space-y-1.5">
                {product.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 font-body text-sm text-foreground"
                  >
                    <ShieldCheck className="w-4 h-4 text-deal-badge flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 text-muted-foreground">
              <div className="flex items-center gap-1 font-body text-xs">
                <Truck className="w-4 h-4" /> Frete Grátis
              </div>

              <div className="flex items-center gap-1 font-body text-xs">
                <ShieldCheck className="w-4 h-4" /> Compra Segura
              </div>

              <div className="flex items-center gap-1 font-body text-xs">
                <Clock className="w-4 h-4" /> Entrega Rápida
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleBuyNow}
                className="w-full py-4 rounded-xl font-body font-extrabold text-lg uppercase tracking-wider text-primary-foreground shadow-cta hover:brightness-110 transition-all"
                style={{ background: "var(--gradient-cta)" }}
              >
                COMPRAR AGORA
              </button>

              <button
                onClick={() => addToCart(product)}
                className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold uppercase hover:bg-primary hover:text-white transition-all"
              >
                ADICIONAR AO CARRINHO
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default ProductPage;