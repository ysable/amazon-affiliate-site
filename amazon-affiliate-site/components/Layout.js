export default function Layout({ children }) {
  return (
    <div className="container">
      <header><h1>Amazon Affiliate Hub</h1></header>
      <main>{children}</main>
      <footer>
        <p>As an Amazon Associate I earn from qualifying purchases.</p>
      </footer>
    </div>
  );
}