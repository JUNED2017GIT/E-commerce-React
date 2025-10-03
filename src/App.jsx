import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import FeaturedProducts from "./components/FeaturedProducts/FeaturedProducts";
import Categories from "./components/Categories/Categories";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Products from "./pages/Products";
import CategoriesPage from "./pages/Categories";
import Deals from "./pages/Deals";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Particles from "../src/hexToRgb";

function App() {
  return (
    <>
      {/* Global Particles Background */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1,
        }}
      >
        <Particles
  particleColors={["#22c55e", "#1e3a8a"]}
          particleCount={600}
          particleSpread={8}
          speed={0.1}
          particleBaseSize={200}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      {/* Main App Content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />{" "}
                {/* ✅ Hero will now show particles as its background */}
                <FeaturedProducts />
                <Categories />
                <Testimonials />
              </>
            }
          />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
