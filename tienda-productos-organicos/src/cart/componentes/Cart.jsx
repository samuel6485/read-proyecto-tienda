import { useCart } from "../../context/CartContext";

    const Cart = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
    const total = getTotalPrice();

    const generarMensaje = () => {
        let mensaje = "Hola, quiero hacer este pedido:%0A%0A";

        cart.forEach((item, index) => {
        mensaje += `${index + 1}. ${item.name} x${item.quantity} - $${item.price * item.quantity}%0A`;
        });

        mensaje += `%0ATotal: $${total}`;

        return mensaje;
    };

    const enviarPedido = () => {
        if (cart.length === 0) {
        alert("El carrito está vacío");
        return;
        }

        const telefono = "573209529822";
        const mensaje = generarMensaje();

        const url = `https://wa.me/${telefono}?text=${mensaje}`;

        window.open(url, "_blank");
        clearCart();
        onClose(); 
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
        }}>
            <div style={{
                background: "white",
                padding: "20px",
                borderRadius: "8px",
                maxWidth: "500px",
                width: "90%",
                maxHeight: "80vh",
                overflowY: "auto"
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                    <h2>🛒 Carrito</h2>
                    <button onClick={onClose} style={{ fontSize: "20px", background: "none", border: "none", cursor: "pointer" }}>×</button>
                </div>

                {cart.length === 0 ? (
                    <p>No hay productos</p>
                ) : (
                    <>
                    {cart.map((item) => (
                        <div key={item.id} style={{ marginBottom: "15px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                        <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                            <img 
                                src={item.image} 
                                alt={item.name}
                                style={{ 
                                    width: "60px", 
                                    height: "60px", 
                                    objectFit: "cover", 
                                    borderRadius: "4px",
                                    border: "1px solid #ddd"
                                }}
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/60x60?text=Producto';
                                }}
                            />
                            <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <div>
                                        <p style={{ margin: "0", fontWeight: "bold" }}>{item.name}</p>
                                        <p style={{ margin: "5px 0", color: "#666" }}>${item.price} c/u</p>
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            style={{ padding: "5px 10px", background: "#f0f0f0", border: "none", borderRadius: "4px", cursor: "pointer" }}
                                        >
                                            -
                                        </button>
                                        <span style={{ minWidth: "30px", textAlign: "center" }}>{item.quantity}</span>
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            style={{ padding: "5px 10px", background: "#f0f0f0", border: "none", borderRadius: "4px", cursor: "pointer" }}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <p style={{ margin: "5px 0", textAlign: "right", fontWeight: "bold" }}>
                                    Subtotal: ${item.price * item.quantity}
                                </p>
                                <button 
                                    onClick={() => removeFromCart(item.id)}
                                    style={{ padding: "5px 10px", background: "#ff4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "12px" }}
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                        </div>
                    ))}

                    <div style={{ borderTop: "2px solid #000", paddingTop: "15px", marginTop: "20px" }}>
                        <h3 style={{ textAlign: "right" }}>Total: ${total}</h3>
                    </div>

                    <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                        <button 
                            onClick={enviarPedido}
                            style={{ flex: 1, padding: "10px", background: "#25d366", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px" }}
                        >
                            📲 Comprar por WhatsApp
                        </button>

                        <button 
                            onClick={clearCart} 
                            style={{ padding: "10px", background: "#ff4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
                        >
                            Vaciar carrito
                        </button>
                    </div>
                    </>
                )}
            </div>
        </div>
    );
    };

    export default Cart;