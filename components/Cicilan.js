import styles from "../styles/cicilan.module.css";

export default function Cicilan() {
  return (
    <div className={styles.container}>
      <div className={styles.textSection}>
        <h1>Pinjaman tunai & cicilan terpercaya dari GoPay</h1>
        <p>
          Biaya cicilan GoPay Pinjam mulai dari 1.13% dan GoPay Later mulai dari 2%.
        </p>
        <button className={styles.button}>Selengkapnya →</button>
      </div>
    </div>
  );
}
