import LegalPageLayout, {
  LegalSection,
} from "@/components/LegalPageLayout";

const PrivacyPolicy = () => {
  return (
    <LegalPageLayout title="Política de Privacidade">
      <LegalSection title="1. Quem somos">
        <p>
          Esta política se aplica ao site abcparacolorir.online (ABC para
          Colorir), que vende um material digital em PDF. Para falar sobre
          privacidade, escreva para{" "}
          <a
            href="mailto:abcparacolorir@gmail.com"
            className="text-primary font-medium hover:underline underline-offset-4 break-words"
          >
            abcparacolorir@gmail.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Dados que tratamos">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-foreground">Compra:</strong> dados
            informados no checkout, como nome, email, telefone e CPF ou CNPJ.
          </li>
          <li>
            <strong className="text-foreground">Pagamento:</strong> processado
            pela Braip, conforme a política da plataforma. Este site não
            armazena dados de cartão.
          </li>
          <li>
            <strong className="text-foreground">Navegação:</strong> páginas
            visitadas, origem da visita, cliques e dados técnicos do aparelho e
            do navegador.
          </li>
          <li>
            <strong className="text-foreground">Atendimento:</strong> as
            informações que você nos envia por email.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Para que usamos os dados">
        <p>
          Usamos os dados para entregar o produto, prestar suporte, processar
          reembolsos, cumprir obrigações legais, prevenir fraudes e medir o
          resultado de visitas e anúncios.
        </p>
      </LegalSection>

      <LegalSection title="4. Pixel da Meta">
        <p>
          Usamos o Pixel da Meta (Facebook e Instagram) para medir e melhorar
          nossos anúncios. Ele registra visualizações de páginas, usa cookies e
          envia dados de navegação à Meta.
        </p>
        <p>
          Você pode bloquear ou apagar cookies no seu navegador e ajustar as
          preferências de anúncios na sua conta Meta.
        </p>
      </LegalSection>

      <LegalSection title="5. Estatísticas de visita da Lovable">
        <p>
          A Lovable coleta estatísticas de visita para nós sem usar cookies,
          sem armazenar nada no seu aparelho, sem guardar endereços IP e sem
          identificar os visitantes. A{" "}
          <a
            href="https://lovable.dev/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline underline-offset-4"
          >
            política de privacidade da Lovable
          </a>{" "}
          explica como ela trata esses dados.
        </p>
        <p>
          São registrados as páginas visitadas, a origem dos visitantes, o país,
          o navegador, o sistema operacional, o tipo de aparelho, o tempo de
          permanência, a velocidade de carregamento das páginas, erros e
          cliques em botões e links.
        </p>
        <p>
          Registramos cliques e outras ações para todos os visitantes, a menos
          que o navegador envie um sinal de Global Privacy Control. Também
          contamos estatísticas básicas de visita para todos: páginas
          visitadas, tempo na página, velocidade e erros. Essa contagem não usa
          cookies e não identifica você.
        </p>
        <p>
          Os dados detalhados são guardados por 90 dias, e os resumos diários
          por um ano.
        </p>
      </LegalSection>

      <LegalSection title="6. Cookie de hospedagem">
        <p>
          Nosso provedor de hospedagem define um cookie estritamente
          necessário. Ele garante que cada página carregada venha da mesma
          versão do site. Esse cookie não contém informações sobre você e
          expira em até 7 dias.
        </p>
      </LegalSection>

      <LegalSection title="7. Compartilhamento">
        <p>
          Compartilhamos dados com os serviços necessários para vender,
          entregar, hospedar e anunciar o produto, incluindo Braip, Meta e
          Lovable, ou quando a lei exigir. Não vendemos seus dados. Alguns
          desses serviços podem tratar dados fora do Brasil.
        </p>
      </LegalSection>

      <LegalSection title="8. Por quanto tempo guardamos">
        <p>
          Guardamos os dados pelo tempo necessário para as finalidades desta
          política e para cumprir obrigações legais. Os prazos das estatísticas
          da Lovable estão descritos na seção 5.
        </p>
      </LegalSection>

      <LegalSection title="9. Seus direitos">
        <p>
          Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode
          pedir confirmação e acesso aos seus dados, correção, exclusão,
          portabilidade, informação sobre compartilhamento e revogação do
          consentimento. Escreva para{" "}
          <a
            href="mailto:abcparacolorir@gmail.com"
            className="text-primary font-medium hover:underline underline-offset-4 break-words"
          >
            abcparacolorir@gmail.com
          </a>
          . Você também pode reclamar à Autoridade Nacional de Proteção de
          Dados (ANPD).
        </p>
      </LegalSection>

      <LegalSection title="10. Crianças">
        <p>
          O material é destinado a crianças, mas a compra deve ser feita por um
          adulto. Não pedimos dados de crianças.
        </p>
      </LegalSection>

      <LegalSection title="11. Alterações">
        <p>
          Podemos atualizar esta política. A data no topo mostra a versão em
          vigor.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default PrivacyPolicy;
