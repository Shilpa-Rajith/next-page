import { useRouter } from "next/router";
import Image from "next/image";
import { useCart } from "../../../context/CartContext";
import Link from "next/link";

const products = [
  { id: 1, name: "Smart Watch", price: 1199, img: "/smartwatch.webp", desc: "Stylish smartwatch with fitness tracking." },
  { id: 2, name: "Headphones", price: 999, img: "/headphones.webp", desc: "High-quality sound and comfort." },
  { id: 3, name: "Sneakers", price: 1999, img: "/snekers.webp", desc: "Premium sneakers with comfort design." },
  { id: 4, name: "Hand Bag", price: 1499, img: "/handbag.webp", desc: "Premium handbag collection with style." },
];

export default function ProductDetails() {
  const router = useRouter();
  const { id } = router.query;
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h2 className="text-center mt-5 text-danger">Product Not Found ❌</h2>;
  }

  return (
    <div className="container py-5">
      <div className="row g-5 align-items-center">

        {/* IMAGE CARD */}
        <div className="col-md-6">
          <div className="bg-light rounded-4 p-4 text-center shadow-sm">
            <Image
              src={product.img}
              alt={product.name}
              width={350}
              height={350}
              style={{ objectFit: "contain" }}
              className="img-fluid"
            />
          </div>
        </div>

        {/* PRODUCT DETAILS */}
        <div className="col-md-6">
          <span className="badge bg-success mb-2">In Stock</span>

          <h2 className="fw-bold mb-3">{product.name}</h2>

          <h4 className="text-success fw-bold mb-3">
            ₹ {product.price}
          </h4>

          <p className="text-muted mb-4">
            {product.desc}
          </p>

          {/* ACTION BUTTONS */}
          <div className="d-flex gap-3 mb-4">
            <button
              className="btn btn-success btn-lg px-4"
              onClick={() => addToCart(product)}
            >
              🛒 Add to Cart
            </button>

            <button
              className="btn btn-outline-secondary btn-lg"
              onClick={() => router.back()}
            >
              ← Back
            </button>
          </div>

          <div className="border-top pt-3 text-muted small">
            ✔ Free Delivery <br />
            ✔ 7-Day Replacement <br />
            ✔ Secure Payment
          </div>
        </div>

      </div>
    </div>
  );
}
