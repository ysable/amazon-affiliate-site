import Layout from "../../components/Layout";
import SEO from "../../components/SEO";

export default function Product({ slug }) {
  return (
    <Layout>
      <SEO title={`${slug} Review`} description={`Review of ${slug}`} />
      <h2>{slug} Review</h2>
      <p>One of the best-selling products on Amazon.</p>
      <a href="https://www.amazon.com" target="_blank" rel="nofollow sponsored">
        <button>Check Price on Amazon</button>
      </a>
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  return { props: { slug: params.slug } };
}