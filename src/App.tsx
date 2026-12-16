import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Button from "./components/ui/Button";
import seo from "./data/seo.json";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Skills from "./pages/Skills";
import Contact from "./pages/Contacts";

const routeMeta: Record<string, { title: string; description: string }> =
  seo.routes;

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const key = pathname.replace(/\/+$/, "") || "/";
    const meta = routeMeta[key] ?? routeMeta["/"];
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <RouteEffects />
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-10 md:px-8 md:pt-14">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="*"
            element={
              <div className="py-32 text-center">
                <h1 className="text-7xl font-extrabold text-brand-600">404</h1>
                <p className="mt-4 text-slate-600">
                  Sorry, this page doesn't exist.
                </p>
                <div className="mt-8">
                  <Button to="/">Back home</Button>
                </div>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
