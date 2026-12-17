import LegalPageLayout, {
  LegalSection,
} from "@/components/LegalPageLayout";

const TermsOfUse = () => {
  return (
    <LegalPageLayout title="Termos de Uso e Reembolso">
      <LegalSection title="1. O produto">
        <p>
          ABC para Colorir é um material digital em PDF, com capa e 26 páginas
          para colorir, em tamanho A4. Nada é enviado pelos Correios.
        </p>
      </LegalSection>

      <LegalSection title="2. Entrega">
        <p>
          Assim que o pagamento é feito, o PDF é enviado para o email cadastrado
          na compra.
        </p>
        <p className="bg-rainbow-yellow/10 border-l-4 border-rainbow-yellow rounded-r-xl p-4">
          <strong className="text-foreground">
            Atenção ao preencher o seu email:
          </strong>{" "}
          confira se está escrito corretamente antes de finalizar a compra,
          para não receber o material no endereço errado.
        </p>
        <p>
          Se não encontrar o email, verifique a caixa de spam ou fale com o
          suporte.
        </p>
      </LegalSection>

      <LegalSection title="3. Uso permitido">
        <p>
          Você pode imprimir as páginas quantas vezes quiser para uso pessoal e
          familiar. Não é permitido revender, distribuir ou publicar o arquivo.
          Para outros usos, fale conosco antes.
        </p>
      </LegalSection>

      <LegalSection title="4. Reembolso em 7 dias">
        <p>
          Você pode desistir da compra em até 7 dias corridos, sem precisar
          explicar o motivo (art. 49 do Código de Defesa do Consumidor). Envie
          um email para{" "}
          <a
            href="mailto:abcparacolorir@gmail.com"
            className="text-primary font-medium hover:underline underline-offset-4 break-words"
          >
            abcparacolorir@gmail.com
          </a>{" "}
          com o email usado na compra.
        </p>
        <p>
          Devolvemos o valor integral pelo mesmo meio de pagamento. O prazo
          para aparecer na sua conta ou fatura depende do banco ou da operadora.
        </p>
      </LegalSection>

      <LegalSection title="5. Problemas com o arquivo">
        <p>
          Se o link não funcionar ou o arquivo vier com defeito, enviaremos
          novamente ou corrigiremos. Os direitos previstos no Código de Defesa
          do Consumidor continuam valendo.
        </p>
      </LegalSection>

      <LegalSection title="6. Atendimento">
        <p>
          Escreva para{" "}
          <a
            href="mailto:abcparacolorir@gmail.com"
            className="text-primary font-medium hover:underline underline-offset-4 break-words"
          >
            abcparacolorir@gmail.com
          </a>
          , de segunda a sexta, das 9h às 18h. Respondemos em até 24 horas
          úteis.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default TermsOfUse;
