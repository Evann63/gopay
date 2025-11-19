import Image from "next/image";
import styles from "../styles/Feature.module.css";

export default function FeatureSection() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        {/* Gambar HP */}
        <div className={styles.imageWrapper}>
          <Image
            src="/images/transfer.png"
            alt="Transfer Gopay"
            width={500}
            height={500}
            className={styles.image}
          />
        </div>

        {/* Teks */}
        <div className={styles.textWrapper}>
          <h2>
            Transfer ke mana aja, <br />
            langsung masuk & gratis 100x/bulan
          </h2>
          <p>
            Pakai aplikasi GoPay bisa transfer ke bank apa aja dan ke sesama
            GoPay. Syarat dan Ketentuan berlaku.
          </p>
          <a href="#" className={styles.button}>
            Selengkapnya →
          </a>
        </div>
      </div>
    </section>
  );
}
