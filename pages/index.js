import Header from "../components/Header";
import Hero from "../components/Hero";
import FeatureSection from "../components/Features";
import PaymentSection from "../components/Payment";
import Cicilan from "../components/cicilan";
import Card from "../components/card";
import SecuritySection from "../components/SecuritySection";
import Promo from "../components/Promo";
import Rekan from "../components/Rekan";
import Download from "../components/Download";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <FeatureSection />
      <PaymentSection/>
      <Cicilan/>
      <Card/>
      <SecuritySection/>
      <Promo/>
      <Rekan/>
      <Download/>
      <Footer/>
    </>
  );
}
