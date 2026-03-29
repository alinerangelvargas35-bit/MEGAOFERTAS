import { useCart } from "@/context/CartContext";

export const CartDrawer = ({ open, setOpen }: any) => {
    const { cart, total, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

    if (!open) return null;

    return (
        <>
            {/* Fundo escuro */}
            <div
                className="fixed inset-0 bg-black/50 z-40"
                onClick={() => setOpen(false)}
            />

            {/* Drawer lateral */}
            <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-xl p-5 overflow-y-auto">

                <h2 className="text-2xl font-bold mb-4">🛒 Carrinho</h2>

                {cart.length === 0 ? (
                    <p>Carrinho vazio</p>
                ) : (
                    <>
                        {cart.map((item) => (
                            <div key={item.id} className="flex justify-between items-center mb-4">

                                <div>
                                    <p className="font-bold">{item.name}</p>
                                    <p className="text-sm">
                                        R$ {(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button onClick={() => decreaseQuantity(item.id)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => increaseQuantity(item.id)}>+</button>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-red-500 ml-2"
                                    >
                                        x
                                    </button>
                                </div>
                            </div>
                        ))}

                        <h3 className="font-bold mt-6">
                            Total: R$ {total.toFixed(2)}
                        </h3>

                        <button className="w-full mt-4 bg-black text-white py-3 rounded">
                            Finalizar Compra
                        </button>
                    </>
                )}
            </div>
        </>
    );
};