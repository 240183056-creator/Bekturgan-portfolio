import { useEffect } from "react";
import { ButtonLink } from "../components/ButtonLink";
import { ArrowLeftIcon } from "../components/icons";

export function NotFound() {
  useEffect(() => {
    document.title = "Page not found · Bekturgan Dyussembaiuly";
  }, []);

  return (
    <section className="animate-fade-in mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="text-gradient text-8xl font-extrabold">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page does not exist</h1>
      <p className="mt-2 text-muted">The link may be mistyped or the project was moved.</p>
      <ButtonLink href="/" variant="primary" className="mt-8">
        <ArrowLeftIcon /> Back to the portfolio
      </ButtonLink>
    </section>
  );
}
