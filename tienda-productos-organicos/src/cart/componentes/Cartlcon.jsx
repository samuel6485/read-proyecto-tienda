import { useState } from "react";
    import { useCart } from "../../context/CartContext";
    import Cart from "./Cart";

    const CartIcon = () => {
    const { cart } = useCart();
    const [isCartOpen, setIsCartOpen] = useState(false);

    const totalItems = cart.reduce(
        (acc, item) => acc + item.quantity,
        0
    );

    return (
        <>
        <div
        onClick={() => setIsCartOpen(true)}
        style={{ position: "relative", cursor: "pointer", zIndex: 999 }}
        >
        <span style={{ fontSize: "28px" }}>🛒</span>

        {totalItems > 0 && (
            <span
            style={{
                position: "absolute",
                top: "-8px",
                right: "-10px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                padding: "4px 7px",
                fontSize: "12px",
                fontWeight: "bold",
            }}
            >
            {totalItems}
            </span>
        )}
        </div>

        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    );
    };

    export default CartIcon;