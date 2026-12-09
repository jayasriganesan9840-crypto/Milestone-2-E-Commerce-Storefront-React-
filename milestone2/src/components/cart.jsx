
import { Link } from "react-router-dom";

export const Cart = ({ cartItems, setCartItems }) => {

    const updateQuantity = (id, value) => {

        setCartItems(items =>
            items
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + value }
                        : item
                )
                .filter(item => item.quantity > 0)
        );

    };

    const removeItem = (id) => {

        setCartItems(
            cartItems.filter(item => item.id !== id)
        );

    };

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cartItems.length === 0) {

        return (

            <div className="empty-cart">

                <h2>Your Cart is Empty!</h2>

                <p>Please add some products.</p>

                <Link to="/" className="view-btn">
                    Shop Now
                </Link>

            </div>

        );

    }

    return (

        <>

            <h2 className="cart-title">
                My Shopping Cart
            </h2>

            <div style={{ overflowX: "auto" }}>

                <table>

                    <thead>

                        <tr>
                            <th>ID</th>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Total</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {cartItems.map(item => (

                            <tr key={item.id}>

                                <td>{item.id}</td>

                                <td>
                                    <img
                                        className="cart-img"
                                        src={item.image}
                                        alt={item.title}
                                    />
                                    <p>{item.title}</p>
                                </td>

                                <td>₹{item.price.toFixed(2)}</td>

                                <td>

                                    <div className="quantity">

                                        <button onClick={() =>
                                            updateQuantity(item.id, -1)
                                        }>
                                            -
                                        </button>

                                        {item.quantity}

                                        <button onClick={() =>
                                            updateQuantity(item.id, 1)
                                        }>
                                            +
                                        </button>

                                    </div>

                                </td>

                                <td>
                                    ₹{(item.price * item.quantity).toFixed(2)}
                                </td>

                                <td>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        Remove
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            <div className="total-box">

                <p>
                    <span>Total Items</span>
                    <b>
                        {cartItems.reduce(
                            (sum, item) => sum + item.quantity, 0
                        )}
                    </b>
                </p>

                <p>
                    <span>Delivery</span>
                    <b>FREE</b>
                </p>

                <h3>
                    <span>Grand Total</span>
                    <span>₹{total.toFixed(2)}</span>
                </h3>

                <button
                    className="checkout-btn"
                    onClick={() => alert("Thank you for shopping with us!")}
                >
                    Place Order
                </button>

            </div>

            <Link to="/" className="view-btn">
                Continue Shopping
            </Link>

        </>

    );
};
