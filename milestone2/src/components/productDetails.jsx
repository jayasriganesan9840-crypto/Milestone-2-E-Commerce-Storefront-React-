
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ProductDetails = ({ cartItems, addToCart }) => {

    const [product, setProduct] = useState(null);

    const params = useParams();

    useEffect(() => {

        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(error => console.log(error));

    }, [params.id]);

    if (!product) {
        return <h3 className="message">Loading Product...</h3>;
    }

    const alreadyAdded = cartItems.some(
        item => item.id === product.id
    );

    return (

        <div className="pdetails">

            <div>

                <img src={product.image} alt={product.title} />

            </div>

            <div>

                <span className="category">
                    {product.category}
                </span>

                <h2>{product.title}</h2>

                <p className="description">
                    {product.description}
                </p>

                <p className="details-price">
                    ₹{product.price.toFixed(2)}
                </p>

                <p className="rating">
                    ★ {product.rating.rate}
                    ({product.rating.count} reviews)
                </p>

                <button
                    className="add-btn"
                    disabled={alreadyAdded}
                    onClick={() => addToCart(product)}
                >
                    {alreadyAdded ? "Already Added" : "Add to Cart"}
                </button>

                <br />

                <Link to="/" className="view-btn">
                    Back to Products
                </Link>

            </div>

        </div>

    );
};
