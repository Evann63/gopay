import Image from "next/image";
import styles from "../styles/Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background PNG */}
      <Image
        src="/images/gopayaman.png"
        alt="GoPay Background"
        layout="fill"
        objectFit="cover"
        priority
      />

      {/* Konten Teks di atas background */}
      <div className={styles.content}>
        <h1 className={styles.title}>Baru! Aplikasi GoPay</h1>
        <p className={styles.subtitle}>
          Aplikasi ringan untuk transfer ke mana aja dan bayar apa aja. <br />
          Download aplikasi GoPay sekarang!
        </p>

        {/* Tombol download */}
        <div className={styles.buttons}>
          <a href="#">
            <Image src="/images/google-play.png" alt="Google Play" width={150} height={45} />
          </a>
          <a href="#">
            <Image src="/images/app-store.png" alt="App Store" width={150} height={45} />
          </a>
        </div>
      </div>
    </section>
  );
}
