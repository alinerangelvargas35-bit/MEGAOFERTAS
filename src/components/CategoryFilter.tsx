import { categories } from "@/data/products";

type Props = {
  active: string;
  onSelect: (cat: string) => void;
};

export const CategoryFilter = ({ active, onSelect }: Props) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`whitespace-nowrap px-4 py-2 rounded-full font-body font-bold text-sm transition-all ${
            active === cat
              ? "bg-primary text-primary-foreground shadow-cta"
              : "bg-muted text-muted-foreground hover:bg-primary/10"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};
