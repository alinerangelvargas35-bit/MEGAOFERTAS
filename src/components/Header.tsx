import { Flame, User, Zap, ShoppingBag, ChevronDown, LogOut, Package } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export const Header = ({ setOpenCart }: any) => {
  const [userName, setUserName] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setUserName(docSnap.data().name);
          } else {
            setUserName(user.email || "Usuário");
          }
        } catch {
          setUserName(user.email || "Usuário");
        }
      } else {
        setUserName(null);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      toast.success("Você saiu da conta.");
      navigate("/");
    } catch {
      toast.error("Erro ao sair da conta.");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container flex items-center justify-between h-14 sm:h-16">
        <Link to="/" className="flex items-center gap-2">
          <Flame className="w-7 h-7 text-primary" />
          <span className="font-display text-2xl sm:text-3xl tracking-wider text-foreground">
            MEGA<span className="text-primary">OFERTAS</span>
          </span>
        </Link>

        <nav className="hidden sm:flex items-center gap-6 font-body font-bold text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary transition">
            Início
          </Link>

          <button
            onClick={() => navigate("/carrinho")}
            className="relative flex items-center gap-1 hover:text-primary transition"
          >
            <ShoppingBag className="w-4 h-4" />
            Carrinho
          </button>

          {userName ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 hover:text-primary transition text-primary font-bold"
              >
                <User className="w-4 h-4" />
                <span className="max-w-[120px] truncate">{userName}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-3 w-52 rounded-xl border border-border bg-card shadow-xl p-2 z-50">
                  <Link
                    to="/meus-pedidos"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition"
                  >
                    <Package className="w-4 h-4" />
                    Meus pedidos
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition text-left text-red-500"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="hover:text-primary transition flex items-center gap-1"
            >
              <User className="w-4 h-4" />
              Login
            </Link>
          )}
        </nav>

        <div className="flex sm:hidden items-center gap-4 text-muted-foreground">
          <Link to="/">
            <Zap className="w-5 h-5" />
          </Link>

          <button onClick={() => navigate("/carrinho")}>
            <ShoppingBag className="w-5 h-5" />
          </button>

          {userName ? (
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="text-primary"
            >
              <User className="w-5 h-5" />
            </button>
          ) : (
            <Link to="/login">
              <User className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>

      {menuOpen && userName && (
        <div className="sm:hidden border-t border-border bg-card p-2">
          <Link
            to="/meus-pedidos"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition"
          >
            <Package className="w-4 h-4" />
            Meus pedidos
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition text-left text-red-500"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </header>
  );
};