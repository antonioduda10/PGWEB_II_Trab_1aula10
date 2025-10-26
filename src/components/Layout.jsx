import Footer from './Footer.jsx'
export default function Layout({ children }) {
  return (
    <div className="page">
      <main className="container">{children}</main>
      <Footer />
    </div>
  )
}
