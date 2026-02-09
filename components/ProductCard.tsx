import Link from "next/link";
import { useCart } from "../context/CartContext";

type ProductType = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default function ProductCard({
  id,
  title,
  price,
  image,
}: ProductType) {

  // ✅ get real addToCart from context
  const { addToCart } = useCart();

  // ✅ create product object
  const product = {
    id,
    title,
    price,
    image,
  };

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={image}
        alt={title}
        className="card-img-top p-3"
        style={{ height: "200px", objectFit: "contain" }}
      />

      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{title}</h6>

        <p className="fw-bold text-success mb-2">
          ₹{price}
        </p>

        <Link
          href={`/products/${id}`}
          className="btn btn-outline-primary mb-2"
        >
          View Details
        </Link>

        <button
          className="btn btn-success btn-lg px-4 mt-auto"
          onClick={() => addToCart(product)}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}
