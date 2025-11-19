import Image from "next/image";
import styles from "../styles/Payment.module.css";
import logos from "../public/images/6logo.png"; // ganti dengan PNG yang kamu upload (isi 6 logo)

export default function PaymentSection() {
  return (
    <section className={styles.container}>
      <h2>Bayar apa aja pakai GoPay</h2>
      <p>
        Mulai dari bayar QRIS apa aja, beli pulsa, token listrik, voucher game, 
        dan bayar tagihan, bisa di aplikasi GoPay.
      </p>

      <div className={styles.logoWrapper}>
        <Image src={logos} alt="GoPay Payment Options" width={400} height={80} />
      </div>

      <button className={styles.cta}>Selengkapnya →</button>
    </section>
  );
}
