import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export const SearchBar = ({ value, onChange }: Props) => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      <input
        type="text"
        placeholder="Buscar ofertas..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2.5 rounded-full border border-border bg-card font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
      />
    </div>
  );
};
