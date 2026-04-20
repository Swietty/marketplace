import Navbar from "../components/Navbar";
import "./Layout.css";

// Main layout component
function Layout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout__content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
