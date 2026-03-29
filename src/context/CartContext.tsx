import { createContext, useContext, useState } from "react";
import { toast } from "sonner";

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
    const [cart, setCart] = useState<any[]>([]);

    // ✅ Adicionar produto
    const addToCart = (product: any) => {
        setCart((prevCart) => {
            if (prevCart.length > 0) {
                toast.error("Só é permitido 1 produto por compra.");
                return prevCart;
            }

            return [
                ...prevCart,
                {
                    ...product,
                    quantity: 1,
                },
            ];
        });
    };
    // ✅ Remover produto
    const removeFromCart = (id: string) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    // 🔥 NOVO — aumentar quantidade
    const increaseQuantity = (id: string) => {
        setCart((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // 🔥 NOVO — diminuir quantidade
    const decreaseQuantity = (id: string) => {
        setCart((prev) =>
            prev
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // ✅ Total em dinheiro
    const total = cart.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    // ✅ Total de itens
    const totalItems = cart.reduce(
        (acc, item) => acc + item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                total,
                totalItems,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart precisa estar dentro do CartProvider");
    }

    return context;
};