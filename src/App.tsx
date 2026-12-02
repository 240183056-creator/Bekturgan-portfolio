import { Backdrop } from "./components/Backdrop";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { ProjectPage } from "./pages/ProjectPage";
import { RouterProvider, useRouter } from "./lib/router";

function Routes() {
  const { path } = useRouter();
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;

  if (clean === "/") return <Home />;
  const match = clean.match(/^\/projects\/([^/]+)$/);
  if (match) return <ProjectPage slug={match[1]} />;
  return <NotFound />;
}

export default function App() {
  return (
    <RouterProvider>
      <Backdrop />
      <Header />
      <main>
        <Routes />
      </main>
      <Footer />
    </RouterProvider>
  );
}
