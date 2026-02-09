import Image from "next/image";
import Link from "next/link";
import banner1 from "../../public/banner 1.png"
import banner2 from "../../public/banner 2.png"
import banner3 from "../../public/banner 3.png"


import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const products = [
  {
    id: 1,
    name: "Smart Watch",
    price: 1199,
    img: "/smartwatch.webp"
  },
  {
    id: 2,
    name: "Headphones",
    price: 999,
    img: "/headphones.webp"
  },
  {
    id: 3,
    name: "Snekers",
    price: 1999,
    img: "/snekers.webp"
  },
  {
    id: 4,
    name: "Hand Bag",
    price: 1499,
    img: "/handbag.webp"
  },
  {
    id: 5,
    name: "Auromin Analog Wall Clock",
    price: 1199,
    img: "/clock.webp"
  },
  {
    id: 6,
    name: "3D Moon Lamp",
    price: 999,
    img: "/lamp.jpg"
  },
  {
    id: 7,
    name: "Instant Camera ",
    price: 1999,
    img: "/camera.webp"
  },
  {
    id: 8,
    name: "Plastic Inflatable Chair",
    price: 1499,
    img: "/kids saoa.webp"
  },

];

export default function Home() {
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black`}
    >
      <div id="mainCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button className="active" data-bs-target="#mainCarousel" data-bs-slide-to="0" />
          <button data-bs-target="#mainCarousel" data-bs-slide-to="1" />
          <button data-bs-target="#mainCarousel" data-bs-slide-to="2" />
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <Image src={banner1} className="d-block w-100" alt="Slide 1" height={550} priority />
          </div>
          <div className="carousel-item">
            <Image src={banner2} className="d-block w-100" alt="Slide 2" height={550} />
          </div>
          <div className="carousel-item">
            <Image src={banner3} className="d-block w-100" alt="Slide 3" height={550} />
          </div>
        </div>
      </div>
      <section className="my-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-10">
              <div
                className="p-5 text-center rounded-4 shadow-sm bg-light"
              >
                <h2 className="fw-bold text-dark mb-3">
                  All-Time Favorites
                </h2>

                <p className="text-muted fs-5 mb-4">
                  Explore our most loved products, carefully selected for you.
                </p>

                <Link href="/products" className="btn btn-outline-success btn-lg px-5">
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      <div className="container py-5">
        <h2 className="text-center fw-bold mb-2">
          Trending Products
        </h2>
        <p className="text-center text-muted mb-5">
          Most loved items this season
        </p>

        <div className="row g-4">
          {products.map((item) => (
            <div key={item.id} className="col-6 col-md-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 text-center">

                {/* IMAGE WRAPPER */}
                <div
                  className="bg-light rounded-top-4 d-flex align-items-center justify-content-center"
                  style={{ height: "220px" }}
                >
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={160}
                    height={160}
                    style={{ objectFit: "contain" }}
                    className="img-fluid"
                  />
                </div>

                {/* CARD BODY */}
                <div className="card-body d-flex flex-column">
                  <h6 className="fw-semibold mb-2">
                    {item.name}
                  </h6>

                  <p className="fw-bold text-success mb-3">
                    ₹{item.price}
                  </p>

                  <Link
                    href="/products"
                    className="btn btn-outline-success mt-auto"
                  >
                    Shop Now
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
}
