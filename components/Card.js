import styles from "../styles/Card.module.css";

export default function Card() {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Dompet digital untuk semua kebutuhanmu</h2>

      <div className={styles.cards}>
        {/* Card kiri: teks di atas, gambar di bawah */}
        <div className={styles.card}>
          <div className={styles.text}>
            <h3>Berbagai metode pembayaran</h3>
            <p>
              Bisa dari sumber dana mana aja, mulai dari GoPay Saldo sampai GoPay Later.
            </p>
            <button className={styles.button}>Selengkapnya →</button>
          </div>
          <div className={styles.imageWrapper}>
            <img src="/images/card1.png" alt="Metode pembayaran" />
          </div>
        </div>

        {/* Card kanan: gambar di atas, teks di bawah */}
        <div className={styles.card}>
          <div className={styles.imageWrapper}>
            <img src="/images/card2.png" alt="Laporan pengeluaran" />
          </div>
          <div className={styles.text}>
            <h3>Laporan pengeluaran</h3>
            <p>
              Pengeluaran tetap terkontrol karena semua transaksi tercatat dan terkategori otomatis.
            </p>
            <button className={styles.button}>Selengkapnya →</button>
          </div>
        </div>
      </div>
    </section>
  );
}
