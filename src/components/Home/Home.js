import banner1 from "../../assets/images/banner/banner1.webp";
import banner2 from "../../assets/images/banner/banner2.webp";
import banner3 from "../../assets/images/banner/banner4.webp";
import styles from "../../styles/home.module.css";
import appliances from "../../assets/images/appliances.jpg";
import electronics from "../../assets/images/electronics.png";
import fashion from "../../assets/images/fashion.png";
import grocery from "../../assets/images/grocery.webp";
import homefurniture from "../../assets/images/home furniture.jpg";
import toy from "../../assets/images/toys.png";
import mobile from "../../assets/images/mobile.png";

function Home() {
  const offers = [
    {
      id: 1,
      title: "50% Off on Electronics",
      description: "Grab best deals on top electronics!",
      image:
        "https://t4.ftcdn.net/jpg/03/64/41/07/360_F_364410756_Ev3WoDfNyxO9c9n4tYIsU5YBQWAP3UF8.jpg",
    },
    {
      id: 2,
      title: "Fashion Fiesta",
      description: "Trendy styles at affordable prices.",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?fm=jpg&q=60&w=3000",
    },
    {
      id: 3,
      title: "Kitchen Essentials",
      description: "Up to 40% off on daily needs.",
      image:
        "https://bergnerhome.in/cdn/shop/articles/Header-Banner-1.png?v=1718542473&width=2048",
    },
  ];

  const categories = [
    { img: grocery, label: "Grocery" },
    { img: mobile, label: "Mobile" },
    { img: fashion, label: "Fashion" },
    { img: electronics, label: "Electronics" },
    { img: homefurniture, label: "Home & Furniture" },
    { img: appliances, label: "Appliances" },
    { img: toy, label: "Beauty & Toys" },
  ];

  return (
    <>
      {/* ===== CATEGORY MENU BAR ===== */}
      <section className={styles.menubar}>
        {categories.map((cat, idx) => (
          <div key={idx} className={styles.menuItem}>
            <div className={styles.iconWrapper}>
              <img src={cat.img} alt={cat.label} className={styles.menuImg} />
            </div>
            <span>{cat.label}</span>
          </div>
        ))}
      </section>

      {/* ===== CAROUSEL ===== */}
      <div
        id="carouselExample"
        className="carousel slide"
        data-bs-ride="true"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={banner1} className="d-block w-100" alt="banner1" />
          </div>
          <div className="carousel-item">
            <img src={banner2} className="d-block w-100" alt="banner2" />
          </div>
          <div className="carousel-item">
            <img src={banner3} className="d-block w-100" alt="banner3" />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" />
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" />
        </button>
      </div>

      {/* ===== OFFERS ===== */}
      <section className="container my-5">
        <h2 className="text-center mb-4 fw-bold">🔥 Exclusive Offers</h2>
        <div className="row">
          {offers.map((offer) => (
            <div key={offer.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow offer-card">
                <img
                  src={offer.image}
                  className="card-img-top"
                  alt={offer.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-semibold">{offer.title}</h5>
                  <p className="card-text">{offer.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
