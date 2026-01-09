import Layout from "../components/Layout";
import SEO from "../components/SEO";
import Link from "next/link";

export default function Home() {
  return (
    <Layout>
      <SEO title="Best Amazon Products" description="Top Amazon best sellers and reviews." />
      <h2>Top Categories</h2>
      <ul>
        <li><Link href="/category/electronics">Electronics</Link></li>
        <li><Link href="/category/travel-gear">Travel Gear</Link></li>
        <li><Link href="/category/home-kitchen">Home & Kitchen</Link></li>
      </ul>
    </Layout>
  );
}