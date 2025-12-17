import styles from "../../styles/aboutus.module.css";

function AboutUs() {
  return (
    <div className={styles.aboutcontainer}>
      <div className={styles.header}>
        <h1>About Us</h1>
        <p className={styles.tagline}>Empowering Your Everyday Shopping</p>
      </div>

      <div className={styles.section}>
        <p>
          <strong>MallMitra</strong> is your trusted online partner for all your shopping needs —
          from electronics and fashion to home essentials and more.
        </p>
        <p>
          Our dedicated team is driven by a passion for quality and customer satisfaction. We aim
          to bring you hand-picked products at the best possible prices, backed by secure payments
          and smooth delivery.
        </p>
      </div>

      <div className={styles.section}>
        <h3>Our Mission</h3>
        <p>
          To make online shopping simple, affordable, and delightful for everyone. We partner with
          reliable vendors and constantly innovate to offer better choices and experiences.
        </p>
      </div>

      <div className={styles.section}>
        <h3>Why Choose Us?</h3>
        <ul>
          <li>✅ Curated product collections</li>
          <li>✅ Affordable pricing</li>
          <li>✅ Trusted customer service</li>
          <li>✅ Fast and secure delivery</li>
        </ul>
      </div>

      <div className={styles.section}>
        <p>
          Thank you for choosing <strong>MallMitra</strong>. We’re excited to serve you and grow
          together!
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
