import { useCart } from "@/context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const CartPage = () => {
    const { cart, removeFromCart, total, increaseQuantity, decreaseQuantity } = useCart();
    const navigate = useNavigate();

    return (
        <div className="container py-10 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">🛒 Seu Carrinho</h1>

            {cart.length === 0 ? (
                <div className="text-center space-y-4">
                    <p className="text-muted-foreground">Seu carrinho está vazio 😢</p>

                    <Link
                        to="/"
                        className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-bold hover:brightness-110 transition"
                    >
                        Voltar às ofertas
                    </Link>
                </div>
            ) : (
                <>
                    <div className="space-y-4">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-card p-4 rounded-lg shadow gap-4"
                            >
                                <div className="flex items-center gap-4">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-20 h-20 object-contain"
                                    />

                                    <div>
                                        <p className="font-bold">{item.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 flex-wrap">

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-red-500 font-bold ml-1 hover:underline"
                                    >
                                        Remover
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 bg-muted p-6 rounded-xl space-y-4">
                        <h2 className="text-2xl font-bold text-right">
                            Total: R$ {total.toFixed(2).replace(".", ",")}
                        </h2>

                        <div className="flex flex-col sm:flex-row gap-4 justify-between">
                            <Link
                                to="/"
                                className="w-full sm:w-auto text-center px-6 py-3 border-2 border-primary text-primary rounded-lg font-bold hover:bg-primary hover:text-white transition"
                            >
                                ← Continuar comprando
                            </Link>

                            <button
                                onClick={() => navigate("/checkout")}
                                className="w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-lg font-bold hover:brightness-110 transition"
                            >
                                FINALIZAR COMPRA 💳
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default CartPage;