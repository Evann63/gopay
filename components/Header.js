import Image from "next/image";
import styles from "../styles/Header.module.css";
import { FaChevronDown } from "react-icons/fa"; // untuk tanda panah kecil

export default function Header() {
  return (
    <header className={styles.header}>
      {/* Logo */}
      <div className={styles.logo}>
        <Image src="/images/gopay-logo.png" alt="GoPay Logo" width={180} height={40} />
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <ul>
          <li>
            <a href="#">Produk <FaChevronDown className={styles.icon} /></a>
          </li>
          <li>
            <a href="#">Merchant <FaChevronDown className={styles.icon} /></a>
          </li>
          <li>
            <a href="#">Perusahaan <FaChevronDown className={styles.icon} /></a>
          </li>
          <li>
            <a href="#">Bantuan <FaChevronDown className={styles.icon} /></a>
          </li>
        </ul>
      </nav>

      {/* Button */}
      <div className={styles.button}>
        <a href="#">Unduh</a>
      </div>
    </header>
  );
}
