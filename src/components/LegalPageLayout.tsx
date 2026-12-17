import { useEffect, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface LegalPageLayoutProps {
  title: string;
  children: ReactNode;
}

interface LegalSectionProps {
  title: string;
  children: ReactNode;
}

export const LegalSection = ({ title, children }: LegalSectionProps) => (
  <section>
    <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3">
      {title}
    </h2>
    <div className="space-y-3 text-muted-foreground leading-relaxed">
      {children}
    </div>
  </section>
);

const LegalPageLayout = ({ title, children }: LegalPageLayoutProps) => {
  useEffect(() => {
    document.title = `${title} | ABC para Colorir`;
    window.scrollTo({ top: 0, behavior: "auto" });

    return () => {
      document.title = "ABC para Colorir | Aprender Brincando";
    };
  }, [title]);

  return (
    <main className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="container py-5 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="text-lg font-extrabold text-gradient-rainbow"
            aria-label="ABC para Colorir - Página inicial"
          >
            ABC para Colorir
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao site
          </Link>
        </div>
      </header>

      <div className="container py-8 md:py-12">
        <article className="max-w-3xl mx-auto bg-card border border-border rounded-2xl shadow-card p-6 sm:p-10 md:p-12">
          <header className="border-b border-border pb-7 mb-8">
            <p className="text-sm font-bold text-primary mb-2">
              ABC para Colorir
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3 leading-tight">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground">
              Última atualização: 17 de dezembro de 2026
            </p>
          </header>

          <div className="space-y-8">{children}</div>
        </article>

        <nav
          className="max-w-3xl mx-auto mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm"
          aria-label="Links legais"
        >
          <Link
            to="/termos"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Termos de Uso e Reembolso
          </Link>
          <Link
            to="/privacidade"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Política de Privacidade
          </Link>
          <a
            href="mailto:abcparacolorir@gmail.com"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Contato
          </a>
        </nav>
      </div>
    </main>
  );
};

export default LegalPageLayout;
