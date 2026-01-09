import Layout from "../../components/Layout";
import SEO from "../../components/SEO";
import Link from "next/link";

export default function Category({ slug }) {
  return (
    <Layout>
      <SEO title={`Best ${slug}`} description={`Best ${slug} products on Amazon`} />
      <h2>Best {slug}</h2>
      <Link href="/product/sample-product">Read Sample Product Review</Link>
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  return { props: { slug: params.slug } };
}