import { useState, useMemo } from "react";
import { HeroBanner } from "@/components/HeroBanner";
import { ProductCard } from "@/components/ProductCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { SearchBar } from "@/components/SearchBar";
import { Header } from "@/components/Header";
import { CountdownTimer } from "@/components/CountdownTimer";
import { products } from "@/data/products";
import { Flame, Gift, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const flashEnd = new Date(Date.now() + 3 * 3600000);

const Index = ({ setOpenCart }: any) => {
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = category === "Todos" || p.category === category;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [category, search]);

  const dealsOfDay = products.filter((p) => p.discount >= 58);
  const bestSellers = products.filter(
    (p) => p.badge === "MAIS VENDIDO" || p.reviews > 1000
  );
  const infantil = products.filter((p) => p.category === "Infantil");
  const achadinhos = products.filter(
    (p) => p.badge === "ACHADINHO" || p.price < 35
  );

  return (
    <div className="min-h-screen bg-background">
      <Header setOpenCart={setOpenCart} />

      <div className="bg-primary text-primary-foreground text-center py-1.5 font-body font-bold text-xs sm:text-sm tracking-wider animate-pulse-urgency">
        PÁSCOA: Até 60% OFF em Ovos de Páscoa + Frete Grátis
      </div>

      <main className="container py-6 space-y-10">
        <HeroBanner />

        <section className="space-y-4">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter active={category} onSelect={setCategory} />
        </section>

        <section>
          <SectionHeader
            icon={<Flame className="w-6 h-6 text-primary" />}
            title="OFERTAS DO DIA"
          />
          <div className="flex justify-center mb-4">
            <CountdownTimer endTime={flashEnd} label="ACABAM EM:" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {dealsOfDay.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader
            icon={<TrendingUp className="w-6 h-6 text-deal-hot" />}
            title="MAIS VENDIDOS"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader
            icon={<Gift className="w-6 h-6 text-deal-badge" />}
            title="OVOS INFANTIS"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {infantil.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader
            icon={<Gift className="w-6 h-6 text-deal-badge" />}
            title="ACHADINHOS DA SEMANA"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {achadinhos.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {search || category !== "Todos" ? (
          <section>
            <SectionHeader
              icon={<Flame className="w-6 h-6 text-primary" />}
              title="RESULTADOS"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {filtered.length > 0 ? (
                filtered.map((p) => <ProductCard key={p.id} product={p} />)
              ) : (
                <p className="col-span-full text-center text-muted-foreground font-body py-12">
                  Nenhum produto encontrado
                </p>
              )}
            </div>
          </section>
        ) : null}

        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-xl p-6 sm:p-8 text-center"
          style={{ background: "var(--gradient-flash)" }}
        >
          <h2 className="text-3xl sm:text-4xl font-display text-accent-foreground tracking-wider mb-2">
            PRODUTOS EXCLUSIVO
          </h2>
          <p className="font-body font-bold text-accent-foreground/80 mb-4">
            Garantimos preços baixos porque nossos produtos vêm direto do fornecedor. Atuamos como parceiros oficiais e recebemos uma comissão por cada venda, repassando a economia diretamente para você!          </p>
        </motion.section>
      </main>

      <footer className="bg-foreground text-card/70 py-8 mt-10">
        <div className="container text-center font-body text-sm space-y-2">
          <p className="font-display text-xl text-card tracking-wider">
            MEGA<span className="text-primary">PÁSCOA</span>
          </p>
          <p>Os melhores ovos de Páscoa com os menores preços!</p>
          <p className="text-xs text-card/40">
            © 2026 MegaOfertas. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

const SectionHeader = ({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) => (
  <div className="flex items-center gap-2 mb-4">
    {icon}
    <h2 className="font-display text-2xl sm:text-3xl text-foreground tracking-wider">
      {title}
    </h2>
  </div>
);

export default Index;