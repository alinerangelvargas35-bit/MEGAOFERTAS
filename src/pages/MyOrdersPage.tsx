import { useEffect, useState } from "react";
import { Header } from "@/components/Header";

type OrderType = {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  product: {
    name: string;
    image: string;
    price: number;
    quantity: number;
  };
};

const MyOrdersPage = ({ setOpenCart }: any) => {
  const [orders, setOrders] = useState<OrderType[]>([]);

  useEffect(() => {
    const savedOrders = localStorage.getItem("orders");
    const parsedOrders = savedOrders ? JSON.parse(savedOrders) : [];
    setOrders(parsedOrders);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header setOpenCart={setOpenCart} />

      <main className="container py-10 max-w-5xl">
        <h1 className="text-3xl font-bold mb-8">Meus Pedidos</h1>

        {orders.length === 0 ? (
          <p className="text-muted-foreground">Você ainda não possui pedidos.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-card rounded-xl shadow p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={order.product.image}
                    alt={order.product.name}
                    className="w-20 h-20 object-contain rounded-lg bg-white"
                  />

                  <div>
                    <h2 className="font-bold text-lg">{order.product.name}</h2>
                    <p className="text-sm text-muted-foreground">
                      Quantidade: {order.product.quantity}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Total: R$ {order.total.toFixed(2).replace(".", ",")}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-2">
                  <span className="px-3 py-1 rounded-full text-sm font-bold bg-yellow-100 text-yellow-700">
                    Aguardando pagamento
                  </span>

                  <span className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleString("pt-BR")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyOrdersPage;