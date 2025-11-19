import Image from "next/image";
import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        {/* Kolom 1 - Logo + kontak */}
        <div className={styles.col}>
          <Image
            src="/images/gopay-logo.png"
            alt="GoPay"
            width={140}
            height={50}
            className={styles.logo}
          />
          <p>Call Center: 1500729</p>
          <p>customerservice@gopay.co.id</p>
          <div className={styles.socials}>
            <Image src="/images/facebook.png" alt="Facebook" width={28} height={28} />
            <Image src="/images/instagram.png" alt="Instagram" width={28} height={28} />
            <Image src="/images/twitter.png" alt="Twitter" width={28} height={28} />
            <Image src="/images/youtube.png" alt="YouTube" width={28} height={28} />
          </div>
        </div>

        {/* Kolom 2 - Produk */}
        <div className={styles.col}>
          <h4>Produk</h4>
          <ul>
            <li>Transfer</li>
            <li>Bayar</li>
            <li>Pinjaman</li>
            <li>Dompet Digital</li>
            <li>Aman</li>
            <li>GoPay Games</li>
          </ul>
        </div>

        {/* Kolom 3 - Merchant */}
        <div className={styles.col}>
          <h4>Merchant</h4>
          <ul>
            <li>Tentang Merchant</li>
            <li>QRIS Merchant</li>
            <li>GoPay Spiker</li>
            <li>Blog Merchant</li>
          </ul>
        </div>

        {/* Kolom 4 - Perusahaan */}
        <div className={styles.col}>
          <h4>Perusahaan</h4>
          <ul>
            <li>Tentang GoPay</li>
            <li>Siaran Pers</li>
            <li>Media Kit</li>
            <li>Pertanyaan Media</li>
            <li>Karier</li>
          </ul>
        </div>

        {/* Kolom 5 - Lainnya */}
        <div className={styles.col}>
          <h4>Lainnya</h4>
          <ul>
            <li>Bantuan</li>
            <li>Bantuan Merchant</li>
            <li>Blog</li>
            <li>Promo</li>
            <li>Hubungi Kami</li>
            <li>Pemberitahuan Privasi</li>
            <li>Kelola Cookie</li>
          </ul>
        </div>

        {/* Kolom 6 - Hubungi Kami */}
        <div className={styles.col}>
          <h4>Hubungi Kami</h4>
          <p>
            Gedung Pasaraya Blok M,
            <br /> Gedung B, Lt. 3 Jalan Iskandarsyah II No. 2,
            <br /> Melawai, Kebayoran Baru
            <br /> Jakarta Selatan 12160
          </p>
          <p>1500729</p>
        </div>

        {/* ---- Bagian bawah tetap di dalam container ---- */}
        <div className={styles.bottom}>
          <p>
            GoPay Indonesia berizin dan diawasi oleh Bank Indonesia. GoPay Pinjam oleh PT Mapan Global Reksa dan GoPay Later oleh PT Multifinance Anak Bangsa berizin dan diawasi oleh OJK.
          </p>
          <p>© 2023–2025 GoPay – PT Dompet Anak Bangsa. All Rights Reserved.</p>
        </div>
      </div>
    </section>
  );
}
