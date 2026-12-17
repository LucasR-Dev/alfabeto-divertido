import { Eye } from "lucide-react";
import paginaAviao from "@/assets/pagina-aviao.jpg.asset.json";
import paginaElefante from "@/assets/pagina-elefante.jpg.asset.json";
import paginaGato from "@/assets/pagina-gato.jpg.asset.json";
import paginaJacare from "@/assets/pagina-jacare.jpg.asset.json";
import paginaMacaco from "@/assets/pagina-macaco.jpg.asset.json";
import paginaTartaruga from "@/assets/pagina-tartaruga.jpg.asset.json";

const ASSET_ORIGIN = "https://alfabeto-aventura-animal.lovable.app";

const pages = [
  { image: paginaAviao, title: "A de Avião" },
  { image: paginaElefante, title: "E de Elefante" },
  { image: paginaGato, title: "G de Gato" },
  { image: paginaJacare, title: "J de Jacaré" },
  { image: paginaMacaco, title: "M de Macaco" },
  { image: paginaTartaruga, title: "T de Tartaruga" },
];

const ProductPreviewSection = () => {
  return (
    <section id="amostras" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 bg-card px-4 py-2 rounded-full mb-4 shadow-sm">
            <Eye className="w-4 h-4 text-rainbow-blue" />
            <span className="text-sm font-bold text-foreground">
              Amostras reais do PDF
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Veja por <span className="text-gradient-rainbow">dentro</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça 6 das 26 páginas que seu filho vai colorir. Cada letra traz
            um desenho grande, divertido e pronto para imprimir.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6 max-w-5xl mx-auto">
          {pages.map((page) => (
            <figure
              key={page.title}
              className="group bg-card p-2 sm:p-3 rounded-2xl border border-border/70 shadow-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-playful"
            >
              <img
                src={`${ASSET_ORIGIN}${page.image.url}`}
                alt={`Página para colorir: ${page.title}`}
                className="w-full h-auto block rounded-xl border border-border/60"
                loading="lazy"
                width={720}
                height={1018}
              />
              <figcaption className="py-3 sm:py-4 text-center text-sm sm:text-base font-bold text-foreground">
                {page.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductPreviewSection;
