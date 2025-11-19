import Image from "next/image";
import styles from "../styles/Download.module.css";

export default function Download() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        {/* Bagian kiri */}
        <div className={styles.textSection}>
          <h1>Baru! Aplikasi GoPay untuk kamu</h1>
          <p>
            Transfer ke mana aja, bayar QRIS dan tagihan apa aja sampai pinjam dengan aman. 
            Download aplikasinya sekarang!
          </p>

          <div className={styles.storeButtons}>
            <Image
              src="/images/gogel.png"
              alt="Google Play"
              width={150}
              height={50}
            />
            <Image
              src="/images/appstr.png"
              alt="App Store"
              width={150}
              height={50}
            />
          </div>
        </div>

        {/* Bagian kanan */}
        <div className={styles.imageSection}>
          <Image
            src="/images/hpkanan.png"
            alt="Aplikasi GoPay"
            width={350}
            height={500}
          />
        </div>
      </div>
    </section>
  );
}
