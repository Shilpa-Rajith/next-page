import ProductCard from "../../../components/ProductCard";

type ProductType = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
};

type Props = {
  products: ProductType[];
};

export default function Products({ products }: Props) {
  return (
    <div>
      <h2 className="mb-4">Products</h2>

      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <ProductCard  {...product} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* PAGE ROUTER DATA FETCHING */
export async function getServerSideProps() {
  // simulate delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const res = await fetch("https://fakestoreapi.com/products");
  const products: ProductType[] = await res.json();

  return {
    props: {
      products,
    },
  };
}
