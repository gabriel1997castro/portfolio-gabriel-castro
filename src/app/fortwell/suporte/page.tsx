import { Metadata } from "next";
import {
  B,
  FORTWELL_EMAIL,
  FooterCard,
  H1,
  H2,
  InLink,
  LangTitle,
  MailLink,
  Page,
  P,
  Section,
  UL,
  siteUrl,
} from "../../memoverse/_components/text";

const title = "Support — Fortwell";
const description =
  "Help for the Fortwell app: free trial, subscription, restoring and cancelling, backups, exporting your log, Apple Health and contact. English and Portuguese versions.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    title,
    description,
    siteName: "Gabriel Castro",
    url: siteUrl("/fortwell/suporte"),
  },
  alternates: { canonical: siteUrl("/fortwell/suporte") },
};

function Mail() {
  return <MailLink email={FORTWELL_EMAIL} />;
}

export default function FortwellSupportPage() {
  return (
    <Page>
      {/* English version. The app is in English, Portuguese, Spanish, German and French. */}
      <article lang="en">
        <H1>Fortwell Support</H1>

        <P className="text-lg">
          This is the help page for <B>Fortwell</B>, a personal log for people
          who use a GLP-1 medication. Questions, bugs and ideas: write to{" "}
          <Mail />. I usually reply within a few days.
        </P>

        <Section id="free-trial">
          <H2>Free trial and subscription</H2>
          <P>
            Fortwell has no account. The yearly plan starts with a{" "}
            <B>7-day free trial</B> offered by the App Store; there is also a
            monthly plan. Prices are shown in the app before you subscribe, in
            your own currency.
          </P>
          <P>
            Without an active subscription or trial, the app opens on the
            subscription screen. <B>Your log is not deleted</B>: it stays on
            your iPhone and is all there again when you subscribe.
          </P>
        </Section>

        <Section id="cancel">
          <H2>How to cancel</H2>
          <P>
            In the app, <B>Settings → Subscription → Manage or cancel in App
            Store</B>, or in your iPhone&apos;s <B>Settings → your name →
            Subscriptions</B>. To avoid being charged, cancel at least 24 hours
            before the trial or the current period ends.{" "}
            <B>Refunds are decided by Apple</B> and requested at
            reportaproblem.apple.com.
          </P>
        </Section>

        <Section id="restore-purchase">
          <H2>How to restore your subscription</H2>
          <P>
            In <B>Settings → Restore purchases</B> (also on the subscription
            screen). The subscription belongs to your App Store account:
            reinstalling the app or switching iPhones does not lose it, as long
            as you use the same Apple Account.
          </P>
        </Section>

        <Section id="new-phone">
          <H2>I changed phones / I want a backup</H2>
          <P>
            Your log lives on your iPhone. In <B>Settings → Backup</B>:
          </P>
          <UL>
            <li>
              <B>Save a backup file</B> creates a file you keep in Files (for
              example, in your iCloud Drive).
            </li>
            <li>
              On the new phone, <B>Restore from a backup file</B> replaces the
              log on that phone with the one in the file.
            </li>
          </UL>
        </Section>

        <Section id="export">
          <H2>Exporting your log</H2>
          <P>
            <B>Settings → Export my data</B> makes a spreadsheet (CSV) with
            every entry, or a PDF report you can show your prescriber.
          </P>
        </Section>

        <Section id="apple-health">
          <H2>Apple Health</H2>
          <P>
            In <B>Settings → Apple Health</B> you choose whether Fortwell reads
            your weight from Apple Health and whether it saves your weigh-ins
            there. It only works with weight. If weigh-ins you don&apos;t
            recognize appear, check which apps write weight in the Health app
            (Browse → Body Measurements → Weight → Data Sources &amp; Access).
          </P>
        </Section>

        <Section id="language">
          <H2>Language</H2>
          <P>
            Fortwell is in English, Portuguese, Spanish, German and French. It
            follows your iPhone&apos;s language; to pick another one, go to{" "}
            <B>Settings → Language</B>.
          </P>
        </Section>

        <Section id="medical">
          <H2>Doses and medical questions</H2>
          <P>
            Fortwell records the dose your prescriber gave you and what you
            log. It <B>does not calculate, change or recommend doses</B> and
            does not give medical advice. Questions about your dose, timing or
            side effects are for your prescriber. In an emergency, call your
            local emergency number.
          </P>
        </Section>

        <Section id="report-problem">
          <H2>Reporting a problem</H2>
          <P>
            Write to <Mail /> with your iPhone model, your iOS version, the app
            version (at the bottom of Settings) and what happened. Please
            don&apos;t send health details you don&apos;t need to share.
          </P>
        </Section>

        <Section id="privacy">
          <H2>Privacy</H2>
          <P>
            No account, no ads, no tracking; your log stays on your iPhone. The
            details are in the{" "}
            <InLink href="/fortwell/privacidade">privacy policy</InLink>.
          </P>
        </Section>
      </article>

      {/* Portuguese version */}
      <article lang="pt-BR">
        <LangTitle>Suporte do Fortwell (Português)</LangTitle>

        <P className="text-lg">
          Esta é a página de ajuda do <B>Fortwell</B>, um registro pessoal para
          quem usa um remédio GLP-1. Dúvidas, erros e
          sugestões: escreva para <Mail />. Normalmente respondo em alguns
          dias.
        </P>

        <Section id="teste-gratis">
          <H2>Teste grátis e assinatura</H2>
          <P>
            O Fortwell não tem conta. O plano anual começa com{" "}
            <B>7 dias grátis</B>, oferecidos pela App Store; há também um plano
            mensal. Os preços aparecem no app antes de assinar, na sua moeda.
          </P>
          <P>
            Sem assinatura ou teste ativo, o app abre na tela de assinatura.{" "}
            <B>Seu registro não é apagado</B>: continua no iPhone e volta
            inteiro quando você assina.
          </P>
        </Section>

        <Section id="cancelar">
          <H2>Como cancelar</H2>
          <P>
            No app, em <B>Ajustes → Assinatura → Gerenciar ou cancelar na App
            Store</B>, ou nos <B>Ajustes do iPhone → seu nome → Assinaturas</B>.
            Para não ser cobrado, cancele pelo menos 24 horas antes do fim do
            teste ou do período atual. <B>Reembolsos são decididos pela Apple</B>{" "}
            e pedidos em reportaproblem.apple.com.
          </P>
        </Section>

        <Section id="restaurar-assinatura">
          <H2>Como restaurar a assinatura</H2>
          <P>
            Em <B>Ajustes → Restaurar compras</B> (também na tela de
            assinatura). A assinatura pertence à sua conta da App Store:
            reinstalar o app ou trocar de iPhone não faz você perdê-la, basta
            usar a mesma conta Apple.
          </P>
        </Section>

        <Section id="trocar-de-celular">
          <H2>Troquei de celular / quero um backup</H2>
          <P>
            Seu registro fica no iPhone. Em <B>Ajustes → Backup</B>:
          </P>
          <UL>
            <li>
              <B>Salvar um arquivo de backup</B> gera um arquivo que você guarda no app
              Arquivos (por exemplo, no seu iCloud Drive).
            </li>
            <li>
              No celular novo, <B>Restaurar de um arquivo de backup</B> troca o
              registro daquele celular pelo do arquivo.
            </li>
          </UL>
        </Section>

        <Section id="exportar">
          <H2>Exportar o registro</H2>
          <P>
            <B>Ajustes → Exportar meus dados</B> gera uma planilha (CSV) com todos
            os registros ou um relatório em PDF para mostrar a quem prescreve.
          </P>
        </Section>

        <Section id="apple-saude">
          <H2>Apple Saúde</H2>
          <P>
            Em <B>Ajustes → Apple Health</B> você escolhe se o Fortwell lê seu
            peso do app Saúde e se grava suas pesagens lá. Só funciona com
            peso. Se aparecerem pesagens que você não reconhece, veja quais
            apps gravam peso no app Saúde (Buscar → Medidas Corporais → Peso →
            Fontes de Dados e Acesso).
          </P>
        </Section>

        <Section id="idioma">
          <H2>Idioma</H2>
          <P>
            O Fortwell está em português, inglês, espanhol, alemão e francês.
            Ele segue o idioma do iPhone; para escolher outro, vá em{" "}
            <B>Ajustes → Idioma</B>.
          </P>
        </Section>

        <Section id="medico">
          <H2>Doses e dúvidas médicas</H2>
          <P>
            O Fortwell registra a dose que foi prescrita e o que você anota.
            Ele <B>não calcula, muda nem recomenda doses</B> e não dá conselho
            médico. Dúvidas sobre dose, horário ou efeitos colaterais são para
            quem prescreve. Numa emergência, ligue para o número de emergência
            local.
          </P>
        </Section>

        <Section id="reportar-problema">
          <H2>Reportar um problema</H2>
          <P>
            Escreva para <Mail /> dizendo qual iPhone, qual versão do iOS, a
            versão do app (no fim de Ajustes) e o que aconteceu. Não precisa
            mandar dados de saúde que você não queira compartilhar.
          </P>
        </Section>

        <Section id="privacidade">
          <H2>Privacidade</H2>
          <P>
            Sem conta, sem anúncios, sem rastreamento; seu registro fica no
            iPhone. Os detalhes estão na{" "}
            <InLink href="/fortwell/privacidade">política de privacidade</InLink>
            .
          </P>
        </Section>
      </article>

      <FooterCard>
        Fortwell is a personal log for GLP-1 medication, made by Gabriel
        Castro. See also the{" "}
        <InLink href="/fortwell/privacidade">privacy policy</InLink> or write
        to <Mail />.
      </FooterCard>
    </Page>
  );
}
