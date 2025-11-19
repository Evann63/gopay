import styles from "../styles/Promo.module.css";

export default function Promo() {
  return (
    <div className={styles.container}>
      <div className={styles.textSection}>
        <p>Promo Bulan Ini</p>
        <h1>Lihat penawaran & cashback terbaik!</h1>

        <a href="#promo" className={styles.button}>
          Cek semua promo →
        </a>
      </div>
    </div>
  );
}
