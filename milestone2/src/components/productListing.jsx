
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export const ProductListing = () => {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");

    const params = useParams();

    useEffect(() => {

        let url = params.category
            ? `https://fakestoreapi.com/products/category/${encodeURIComponent(params.category)}`
            : "https://fakestoreapi.com/products";

        fetch(url)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(error => console.log(error));

    }, [params.category]);

    const result = products
        .filter(item =>
            item.title.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {

            if (sort === "low") return a.price - b.price;

            if (sort === "high") return b.price - a.price;

            if (sort === "rating") return b.rating.rate - a.rating.rate;

            return 0;
        });

    return (

        <>

            <div className="heading">

                <h2>Welcome to Lavender Store</h2>

                <p>Discover products you will love!</p>

            </div>

            <div className="toolbar">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                >

                    <option value="">Sort Products</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>

                </select>

            </div>

            {result.length === 0 ? (

                <h3 className="message">
                    No Products Found!
                </h3>

            ) : (

                <section id="gallery">

                    {result.map(item => (

                        <div className="product-card" key={item.id}>

                            <img src={item.image} alt={item.title} />

                            <span className="category">
                                {item.category}
                            </span>

                            <h3>{item.title}</h3>

                            <p className="price">
                                ₹{item.price.toFixed(2)}
                            </p>

                            <p className="rating">
                                ★ {item.rating.rate}
                            </p>

                            <Link
                                className="view-btn"
                                to={`/product/${item.id}`}
                            >
                                View Details
                            </Link>

                        </div>

                    ))}

                </section>

            )}

        </>

    );
};
