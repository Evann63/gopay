import Image from "next/image";
import styles from "../styles/SecuritySection.module.css";
import aman from "../public/images/gopaysafe.png"; // ganti dengan PNG yang kamu upload (isi 6 logo)

export default function PaymentSection() {
  return (
    <section className={styles.container}>
  
  

      <div className={styles.logoWrapper}>
        <Image src={aman} alt="GoPay Payment Options" width={125} height={80} />
      </div>
          <h2>Transaksi Aman dan terpercaya</h2>
    <p>
        Dengan perlindungan akun, layanan bantuan 24/7, Jaminan Saldo Kembali, dan perlindungan data & privasi. GoPay juga teregulasi oleh pemerintah.
      </p>
      <button className={styles.cta}>Selengkapnya →</button>
    </section>
  );
}
