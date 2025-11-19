import Image from "next/image";
import styles from "../styles/Rekan.module.css";

export default function Partners() {
  const images = [
    { src: "/images/alfamart.png", alt: "Alfamart" },
    { src: "/images/appstore.png", alt: "App Store" },
    { src: "/images/bca.png", alt: "BCA" },
    { src: "/images/bluebird.png", alt: "Bluebird" },
    { src: "/images/bni.png", alt: "BNI" },
    { src: "/images/bri.png", alt: "BRI" },
    { src: "/images/bsi.png", alt: "BSI" },
    { src: "/images/cimb.png", alt: "CIMB" },
    { src: "/images/codashop.png", alt: "Codashop" },
    { src: "/images/gojek.png", alt: "Gojek" },
    { src: "/images/gp.png", alt: "Google Play" },
    { src: "/images/indomaret.png", alt: "Indomaret" },
    { src: "/images/jago.png", alt: "Jago" },
    { src: "/images/mandiri.png", alt: "Mandiri" },
    { src: "/images/mcd.png", alt: "McDonald's" },
    { src: "/images/pln.png", alt: "PLN" },
    { src: "/images/telkomsel.png", alt: "Telkomsel" },
    { src: "/images/tirta.png", alt: "Tirta Dharmasraya" },
    { src: "/images/tokopedia.png", alt: "Tokopedia" },
    { src: "/images/xl.png", alt: "XL" },
  ];

  const lastImage = { src: "/images/xxi.png", alt: "XXI" };

  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>Rekan usaha kami</h2>
      <p className={styles.subtitle}>
        Temui GoPay di toko &amp; resto favoritmu, dan nikmatin pembayaran praktis.
      </p>

      <div className={styles.container}>
        <div className={styles.grid}>
          {images.map((image, i) => (
            <div key={i} className={styles.logoItem}>
              <Image src={image.src} alt={image.alt} width={120} height={60} />
            </div>
          ))}
        </div>

        <div className={styles.lastRow}>
          <Image src={lastImage.src} alt={lastImage.alt} width={120} height={60} />
        </div>

        <button className={styles.button}>Lihat semua rekan usaha →</button>
      </div>
    </section>
  );
}
