"use client";

import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  brand: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

export default function Home() {
  const products: Product[] = [
    {
      id: 1,
      name: "Alambre de púas Motto 500",
      price: 142,
      brand: "Vicson",
    },
    {
      id: 2,
      name: "Alambre de púas Motto 400",
      price: 89,
      brand: "Vicson",
    },
    {
      id: 3,
      name: "Alambre de púas Motto Fort 500",
      price: 105,
      brand: "Vicson",
    },
    {
      id: 4,
      name: "Pego 10 kg",
      price: 8,
      brand: "Atria",
    },
    {
      id: 5,
      name: "Alambre para cerco eléctrico 50 kg",
      price: 210,
      brand: "(sin marca)",
    },
    {
      id: 6,
      name: "Desmalezadora 43cc",
      price: 210,
      brand: "Toyama",
    },
  ];

  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckout, setIsCheckout] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"envio" | "retiro" | "">(
    ""
  );
  const [shippingAddress, setShippingAddress] = useState("");

  const addToCart = (product: Product) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.product.id === product.id
      );
      if (existing) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentCart, { product, quantity: 1 }];
    });
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleStartCheckout = () => {
    if (cart.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }
    setIsCheckout(true);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName || !customerPhone || !shippingMethod) {
      alert("Por favor, completa nombre, teléfono y método de entrega.");
      return;
    }

    console.log("Pedido:", {
      customerName,
      customerPhone,
      customerEmail,
      shippingMethod,
      shippingAddress,
      cart,
      total: cartTotal,
    });

    alert(
      "¡Pedido registrado (simulado)! Más adelante esto se enviará al sistema."
    );

    setCart([]);
    setIsCheckout(false);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerEmail("");
    setShippingMethod("");
    setShippingAddress("");
    setShowCart(false);
  };

  const handleBackToCart = () => {
    setIsCheckout(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Encabezado */}
      <header className="bg-orange-600 text-white">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <h1 className="text-xl md:text-2xl font-bold">DIMACO C.A.</h1>
          <button
            onClick={() => {
              setShowCart(!showCart);
              setIsCheckout(false);
            }}
            className="bg-white text-orange-600 font-semibold px-3 py-1 rounded text-sm"
          >
            Carrito ({cart.length})
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Buscador */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Buscar productos (alambre, pego, desmalezadora)..."
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Lista de productos */}
        <h2 className="text-lg font-semibold mb-4">Productos destacados</h2>

        {filteredProducts.length === 0 ? (
          <p className="text-sm text-gray-600">
            No se encontraron productos para: <strong>{search}</strong>
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded shadow-sm p-3 flex flex-col"
              >
                <div className="h-24 bg-gray-100 flex items-center justify-center mb-2 rounded">
                  <span className="text-gray-400 text-xs text-center px-2">
                    Aquí irá la foto del producto
                  </span>
                </div>
                <h3 className="font-semibold text-sm mb-1">{p.name}</h3>
                <p className="text-xs text-gray-500 mb-1">{p.brand}</p>
                <p className="font-bold text-orange-600 text-sm mb-2">
                  ${p.price.toFixed(2)}
                </p>
                <button
                  onClick={() => addToCart(p)}
                  className="mt-auto bg-orange-600 text-white text-xs md:text-sm rounded py-1"
                >
                  Agregar al carrito
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Carrito o Checkout */}
        {showCart && !isCheckout && (
          <section className="mt-8 bg-white rounded shadow-md p-4">
            <h2 className="text-lg font-semibold mb-3">Carrito</h2>
            {cart.length === 0 ? (
              <p className="text-sm text-gray-600">
                No hay productos en el carrito.
              </p>
            ) : (
              <>
                <ul className="divide-y divide-gray-200 mb-3">
                  {cart.map((item) => (
                    <li
                      key={item.product.id}
                      className="py-2 flex justify-between text-sm"
                    >
                      <div>
                        <p className="font-medium">{item.product.name}</p>
                        <p className="text-xs text-gray-500">
                          Cantidad: {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold text-orange-600">
                        $
                        {(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between items-center border-t pt-2">
                  <span className="font-semibold">Total:</span>
                  <span className="font-bold text-orange-600">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={handleStartCheckout}
                  className="mt-3 w-full bg-green-600 text-white rounded py-2 text-sm font-semibold"
                >
                  Continuar compra
                </button>
              </>
            )}
          </section>
        )}

        {/* Formulario de checkout */}
        {showCart && isCheckout && (
          <section className="mt-8 bg-white rounded shadow-md p-4">
            <h2 className="text-lg font-semibold mb-3">
              Datos para completar tu pedido
            </h2>
            <form onSubmit={handleSubmitOrder} className="space-y-3 text-sm">
              <div>
                <label className="block mb-1 font-medium">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Teléfono / WhatsApp *
                </label>
                <input
                  type="tel"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Correo</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Método de entrega *
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="envio"
                      checked={shippingMethod === "envio"}
                      onChange={() => setShippingMethod("envio")}
                    />
                    <span>Envío a domicilio</span>
                  </label>
                  <label className="flex items-center gap-1">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="retiro"
                      checked={shippingMethod === "retiro"}
                      onChange={() => setShippingMethod("retiro")}
                    />
                    <span>Retiro en tienda</span>
                  </label>
                </div>
              </div>

              {shippingMethod === "envio" && (
                <div>
                  <label className="block mb-1 font-medium">
                    Dirección completa para el envío *
                  </label>
                  <textarea
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    rows={3}
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="border-t pt-2 flex justify-between items-center">
                <span className="font-semibold">Total del pedido:</span>
                <span className="font-bold text-orange-600">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleBackToCart}
                  className="flex-1 border border-gray-300 rounded py-2 font-semibold"
                >
                  Volver al carrito
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white rounded py-2 font-semibold"
                >
                  Enviar pedido
                </button>
              </div>
            </form>
          </section>
        )}
      </main>

      <footer className="mt-8 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 text-xs text-gray-600 flex flex-col md:flex-row justify-between gap-2">
          <span>
            © {new Date().getFullYear()} DISTRIBUIDORA DE MATERIALES Y
            MAQUINARIAS COJEDES SA (DIMACO C.A.). Todos los derechos
            reservados.
          </span>
          <span>Sitio demo en desarrollo para ventas en línea.</span>
        </div>
      </footer>
    </div>
  );
}
