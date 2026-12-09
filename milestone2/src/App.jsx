
import { useState, useEffect } from "react";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

import { ProductListing } from "./components/productListing";
import { ProductDetails } from "./components/productDetails";
import { Cart } from "./components/cart";

import "./App.css";

function App() {

    const [categories, setCategories] = useState([]);

    const [cartItems, setCartItems] = useState(
        JSON.parse(localStorage.getItem("cart")) || []
    );

    useEffect(() => {

        fetch("https://fakestoreapi.com/products/categories")
            .then(res => res.json())
            .then(data => setCategories(data));

    }, []);

    useEffect(() => {

        localStorage.setItem("cart", JSON.stringify(cartItems));

    }, [cartItems]);

    const addToCart = (product) => {

        const existing = cartItems.find(item => item.id === product.id);

        if (existing) {

            setCartItems(cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));

        } else {

            setCartItems([
                ...cartItems,
                { ...product, quantity: 1 }
            ]);

        }
    };

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity, 0
    );

    return (

        <BrowserRouter>

            <header>

                <div className="logo">
                    LAVENDER<span>.</span>
                    <p>Smart Shopping Store</p>
                </div>

                <Link to="/cart" className="cart-link">
                    🛒 Cart ({totalItems})
                </Link>

            </header>

            <nav>

                <Link to="/">Home</Link>

                {categories.map(category => (
                    <Link
                        key={category}
                        to={`/categories/${encodeURIComponent(category)}`}
                    >
                        {category}
                    </Link>
                ))}

            </nav>

            <main>

                <Routes>

                    <Route
                        path="/"
                        element={<ProductListing />}
                    />

                    <Route
                        path="/categories/:category"
                        element={<ProductListing />}
                    />

                    <Route
                        path="/product/:id"
                        element={
                            <ProductDetails
                                cartItems={cartItems}
                                addToCart={addToCart}
                            />
                        }
                    />

                    <Route
                        path="/cart"
                        element={
                            <Cart
                                cartItems={cartItems}
                                setCartItems={setCartItems}
                            />
                        }
                    />

                </Routes>

            </main>

            <footer>
                <h3>LAVENDER.</h3>
                <p>Simple Shopping. Better Experience.</p>
                <small>© 2026 Lavender Store</small>
            </footer>

        </BrowserRouter>

    );
}

export default App;
