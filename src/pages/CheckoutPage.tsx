import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const CheckoutPage = () => {
    const { cart, total } = useCart();
    const [loadingCep, setLoadingCep] = useState(false);

    const [formData, setFormData] = useState({
        nome: "",
        email: "",
        telefone: "",
        cep: "",
        rua: "",
        numero: "",
        bairro: "",
        cidade: "",
        uf: "",
    });

    const frete = total >= 150 ? 0 : 15;
    const totalFinal = total + frete;

    const fetchAddressByCep = async (cep: string) => {
        const cleanCep = cep.replace(/\D/g, "");

        if (cleanCep.length !== 8) return;

        try {
            setLoadingCep(true);

            const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);

            if (!response.ok) {
                throw new Error("Erro ao buscar CEP");
            }

            const data = await response.json();

            if (data.erro) {
                alert("CEP não encontrado.");
                return;
            }

            setFormData((prev) => ({
                ...prev,
                cep: data.cep || prev.cep,
                rua: data.logradouro || "",
                bairro: data.bairro || "",
                cidade: data.localidade || "",
                uf: data.uf || "",
            }));
        } catch (error) {
            console.error(error);
            alert("Não foi possível buscar o endereço pelo CEP.");
        } finally {
            setLoadingCep(false);
        }
    };

    const handleChange = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;

        if (name === "cep") {
            const maskedCep = value
                .replace(/\D/g, "")
                .replace(/^(\d{5})(\d)/, "$1-$2")
                .slice(0, 9);

            setFormData((prev) => ({
                ...prev,
                cep: maskedCep,
            }));

            const cleanCep = maskedCep.replace(/\D/g, "");
            if (cleanCep.length === 8) {
                await fetchAddressByCep(cleanCep);
            }

            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: name === "uf" ? value.toUpperCase() : value,
        }));
    };
    const heatLinks: Record<number, string> = {
        1: "https://heat.com.br/checkout/d9d7fad5-9b15-4f10-95d9-17254f34dc69",
        2: "https://heat.com.br/checkout/c6e828e9-5842-48f6-9591-3df98979b625",
        3: "https://heat.com.br/checkout/7bfbb60f-5d63-4d03-85ba-3b83dcefa573",
        5: "https://heat.com.br/checkout/da6270d1-3fa4-4cde-9722-25ecc0f07f13",
        6: "https://heat.com.br/checkout/f1f626dd-c8ff-46d8-9fb3-cc58f8b73a22",
        7: "https://heat.com.br/checkout/ac4fcde6-c3e2-4ef6-99e6-a154dc98b08a",
        8: "https://heat.com.br/checkout/cda6b0f4-cb9e-47bc-a335-1e5066bf0d8a",
        9: "https://heat.com.br/checkout/cb208f95-3ea9-4247-aac2-694ec96dbaa8",
        10: "https://heat.com.br/checkout/ba76cfc6-e4a2-41aa-9c0b-108c24454da8",
        11: "https://heat.com.br/checkout/c3101e72-d554-44bd-bf3b-28f22d46330d",
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const { nome, email, telefone, cep, rua, numero, bairro, cidade, uf } = formData;

        if (!nome || !email || !telefone || !cep || !rua || !numero || !bairro || !cidade || !uf) {
            alert("Preencha todos os campos.");
            return;
        }

        if (cart.length === 0) {
            alert("Seu carrinho está vazio.");
            return;
        }

        const product = cart[0];

        const newOrder = {
            id: Date.now().toString(),
            status: "aguardando_pagamento",
            createdAt: new Date().toISOString(),
            customer: {
                nome,
                email,
                telefone,
            },
            address: {
                cep,
                rua,
                numero,
                bairro,
                cidade,
                uf,
            },
            product: {
                id: product.id,
                name: product.name,
                image: product.image,
                price: product.price,
                quantity: product.quantity,
            },
            subtotal: total,
            frete,
            total: totalFinal,
        };

        const existingOrders = localStorage.getItem("orders");
        const orders = existingOrders ? JSON.parse(existingOrders) : [];

        orders.unshift(newOrder);

        localStorage.setItem("orders", JSON.stringify(orders));

        const heatLink = heatLinks[Number(product.id)];

        if (!heatLink) {
            alert("Produto sem link de pagamento.");
            return;
        }

        window.open(heatLink, "_blank");
    };

    return (
        <div className="container py-10 max-w-6xl">
            <h1 className="text-3xl font-bold mb-8">Finalizar Compra</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <form
                    onSubmit={handleSubmit}
                    className="lg:col-span-2 bg-card p-6 rounded-xl shadow space-y-6"
                >
                    <div>
                        <h2 className="text-xl font-bold mb-4">Dados do cliente</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="nome"
                                placeholder="Nome completo"
                                value={formData.nome}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="E-mail"
                                value={formData.email}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                            />

                            <input
                                type="text"
                                name="telefone"
                                placeholder="Telefone"
                                value={formData.telefone}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full md:col-span-2"
                            />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold mb-4">Endereço</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <input
                                    type="text"
                                    name="cep"
                                    placeholder="CEP"
                                    value={formData.cep}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                    maxLength={9}
                                />
                                {loadingCep && (
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Buscando endereço...
                                    </p>
                                )}
                            </div>

                            <input
                                type="text"
                                name="rua"
                                placeholder="Rua"
                                value={formData.rua}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                            />

                            <input
                                type="text"
                                name="numero"
                                placeholder="Número"
                                value={formData.numero}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                            />

                            <input
                                type="text"
                                name="bairro"
                                placeholder="Bairro"
                                value={formData.bairro}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                            />

                            <input
                                type="text"
                                name="cidade"
                                placeholder="Cidade"
                                value={formData.cidade}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                            />

                            <input
                                type="text"
                                name="uf"
                                placeholder="UF"
                                value={formData.uf}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full md:col-span-2"
                                maxLength={2}
                            />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold mb-4">Pagamento</h2>

                        <div className="border rounded-lg p-4 bg-green-50 flex items-center gap-3">
                            <span className="text-xl">💚</span>
                            <div>
                                <p className="font-bold text-green-700">Pagamento via PIX</p>
                                <p className="text-sm text-muted-foreground">
                                    Após finalizar, você receberá a chave PIX para pagamento.
                                </p>
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full px-6 py-3 bg-primary text-white rounded-lg font-bold hover:brightness-110 transition"
                    >
                        Confirmar Pedido
                    </button>
                </form>

                <div className="bg-card p-6 rounded-xl shadow h-fit">
                    <h2 className="text-2xl font-bold mb-4">Resumo do pedido</h2>

                    <div className="space-y-3">
                        {cart.map((item) => (
                            <div key={item.id} className="flex justify-between gap-4">
                                <span>
                                    {item.name} x{item.quantity}
                                </span>
                                <span>
                                    R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                                </span>
                            </div>
                        ))}
                    </div>

                    <hr className="my-4" />

                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>R$ {total.toFixed(2).replace(".", ",")}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Frete</span>
                            <span>
                                {frete === 0
                                    ? "Grátis"
                                    : `R$ ${frete.toFixed(2).replace(".", ",")}`}
                            </span>
                        </div>

                        <div className="flex justify-between font-bold text-lg pt-2">
                            <span>Total</span>
                            <span>R$ {totalFinal.toFixed(2).replace(".", ",")}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;