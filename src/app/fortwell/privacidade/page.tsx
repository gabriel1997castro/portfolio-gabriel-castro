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

const title = "Privacy Policy — Fortwell";
const description =
  "How the Fortwell app handles your data: no account, no ads, no tracking; your log stays on your iPhone, and only the subscription record leaves it. English and Portuguese versions.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    title,
    description,
    siteName: "Gabriel Castro",
    url: siteUrl("/fortwell/privacidade"),
  },
  alternates: { canonical: siteUrl("/fortwell/privacidade") },
};

/* Fortwell's own support address (same one as /fortwell/suporte). */
function ContactLink() {
  return <MailLink email={FORTWELL_EMAIL} />;
}

export default function FortwellPrivacyPage() {
  return (
    <Page>
      {/* English version. The app is in English, Portuguese, Spanish, German and French. */}
      <article lang="en">
        <H1>Fortwell Privacy Policy</H1>

        <P>Last updated: December 2, 2026.</P>

        <P className="text-lg">
          <B>Fortwell</B> is a personal log for people who use a GLP-1
          medication: doses, injection sites, weight, protein, side effects,
          workouts and notes. It is made by Gabriel Guimarães Almeida de
          Castro, an independent developer.
        </P>

        <Section id="summary">
          <H2>In short</H2>
          <P>
            Fortwell has no account and no sign-in, no ads, no analytics and no
            tracking. <B>Your log stays on your iPhone.</B> The one thing that
            leaves it is the <B>subscription record</B>, explained under{" "}
            <InLink href="#subscription">Subscription</InLink>, and it never
            includes anything from your log.
          </P>
        </Section>

        <Section id="where-your-log-is-kept">
          <H2>Where your log is kept</H2>
          <P>
            Everything you enter (medication and dose as prescribed, doses,
            sites, weigh-ins, protein, side effects, workouts, measurements and
            notes) is stored in the app&apos;s own database{" "}
            <B>on your iPhone</B>. It is not sent anywhere, and I never receive
            it or see it.
          </P>
          <P>
            If your iPhone backs itself up (to iCloud or to a computer), that
            backup can include the app&apos;s data, as it does for other apps.
            Apple&apos;s settings on your phone decide that, not this app.
          </P>
        </Section>

        <Section id="subscription">
          <H2>Subscription</H2>
          <P>
            Fortwell is a subscription sold through the App Store, with a
            7-day free trial on the yearly plan for new subscribers. Apple
            processes the payment; I never see your name, your card or any
            payment details.
          </P>
          <P>
            To know whether your trial or subscription is active, the app uses{" "}
            <B>RevenueCat</B> (RevenueCat, Inc.). It receives the purchase
            record for this app (which plan, when, the store country and the
            price) with a <B>random identifier created by the app</B>, plus the
            technical data any connection sends (device model, system and app
            version, IP address). It does not receive your name, e-mail or
            Apple Account, and it receives <B>nothing from your log</B>: no
            doses, medication, weight, health details or notes. I use this only
            to open the app for subscribers. See the privacy policies of
            RevenueCat (revenuecat.com/privacy) and Apple.
          </P>
          <P>
            The app also keeps the last answer (the plan and its dates) on your
            iPhone, so it opens without asking again. It is not part of your
            log or of your exports.
          </P>
        </Section>

        <Section id="apple-health">
          <H2>Apple Health</H2>
          <P>
            Only if you turn it on in the app&apos;s Settings. Fortwell reads{" "}
            <B>body weight</B> from Apple Health and saves the weigh-ins you log
            to Apple Health as body weight. Nothing else: no doses, medication,
            side effects, protein or workouts. Reading and saving are separate
            switches, and iOS asks your permission for each.
          </P>
          <P>
            This happens on the phone, through iOS. Data from Apple Health is
            never used for ads or analytics, never sent to RevenueCat or to any
            server, and I never receive it. You can stop sharing at any time in
            the Health app.
          </P>
        </Section>

        <Section id="what-you-share">
          <H2>What leaves the phone only when you ask</H2>
          <UL>
            <li>
              <B>Exports:</B> a CSV file or a PDF report for your prescriber is
              made on the phone and handed to the iOS share sheet. You choose
              where it goes. The app deletes its own copy when the share sheet
              closes.
            </li>
            <li>
              <B>Backup file:</B> a file of your whole log, made on the phone
              and handed to the share sheet; you choose where it goes. It is
              readable text and includes health details, so keep it somewhere
              private. Restoring reads a file you pick.
            </li>
          </UL>
        </Section>

        <Section id="widgets">
          <H2>Widgets</H2>
          <P>
            While your trial or subscription is active, the app keeps a small
            summary on your iPhone for its Home Screen and Lock Screen widgets
            (dose day and time, last injection site, this week&apos;s entries,
            today&apos;s protein, this week&apos;s strength sessions and, in
            maintenance, your state against your line). It never includes the
            name or the dose of your medication and is not sent anywhere.
            Lock Screen widgets can be seen without unlocking your phone, so
            add them only where that is fine with you.
          </P>
        </Section>

        <Section id="notifications">
          <H2>Notifications</H2>
          <P>
            Reminders are local notifications scheduled on the phone. They say
            it is time to log something and never show the name or the dose of
            your medication. The app does not use remote (push) notifications.
          </P>
        </Section>

        <Section id="deleting">
          <H2>Deleting your data</H2>
          <P>
            You can erase everything from the app&apos;s Settings, and deleting
            the app deletes your log from your iPhone. Export it first if you
            want to keep a copy. A backup your iPhone already made follows
            Apple&apos;s settings. To ask for the subscription record kept by
            RevenueCat to be deleted, contact me (below).
          </P>
        </Section>

        <Section id="not-medical">
          <H2>Not a medical service</H2>
          <P>
            Fortwell records what you enter. It does not give medical advice
            and never calculates or recommends a dose.
          </P>
        </Section>

        <Section id="children">
          <H2>Children</H2>
          <P>
            Fortwell is not meant for children and collects no personal data
            from anyone. The subscription record above does not identify the
            person.
          </P>
        </Section>

        <Section id="changes">
          <H2>Changes</H2>
          <P>
            If this policy changes, the date above changes and the new version
            appears on this page.
          </P>
        </Section>

        <P>
          Contact: <ContactLink />
        </P>
      </article>

      {/* Versão em português */}
      <article lang="pt-BR">
        <LangTitle>Política de Privacidade do Fortwell (português)</LangTitle>

        <P>Última atualização: 2 de dezembro de 2026.</P>

        <P className="text-lg">
          O <B>Fortwell</B> é um registro pessoal para quem usa medicamento
          GLP-1: doses, locais de aplicação, peso, proteína, efeitos
          colaterais, treinos e anotações. É feito por Gabriel Guimarães
          Almeida de Castro, desenvolvedor independente.
        </P>

        <Section id="resumo">
          <H2>Em resumo</H2>
          <P>
            O Fortwell não tem conta nem login, não usa anúncios, análise de
            uso nem rastreamento. <B>Seu registro fica no seu iPhone.</B> A
            única coisa que sai dele é o <B>registro da assinatura</B>,
            explicado em <InLink href="#assinatura">Assinatura</InLink>, e ele
            nunca inclui nada do seu registro.
          </P>
        </Section>

        <Section id="onde-fica">
          <H2>Onde fica o seu registro</H2>
          <P>
            Tudo o que você anota (medicamento e dose como prescritos, doses,
            locais, pesagens, proteína, efeitos colaterais, treinos, medidas e
            anotações) fica no banco de dados do app,{" "}
            <B>dentro do seu iPhone</B>. Não é enviado a lugar nenhum, e eu
            nunca recebo nem vejo esses dados.
          </P>
          <P>
            Se o seu iPhone faz backup (no iCloud ou no computador), esse backup
            pode incluir os dados do app, como acontece com outros apps. Quem
            decide isso são os ajustes da Apple no seu aparelho, não o app.
          </P>
        </Section>

        <Section id="assinatura">
          <H2>Assinatura</H2>
          <P>
            O Fortwell é uma assinatura vendida pela App Store, com teste
            grátis de 7 dias no plano anual para novos assinantes. A Apple
            processa o pagamento; eu nunca vejo seu nome, seu cartão nem dados
            de pagamento.
          </P>
          <P>
            Para saber se o teste ou a assinatura estão ativos, o app usa o{" "}
            <B>RevenueCat</B> (RevenueCat, Inc.). Ele recebe o registro das
            compras deste app (qual plano, quando, o país da loja e o preço)
            com um <B>identificador aleatório criado pelo app</B>, além dos
            dados técnicos que qualquer conexão envia (modelo do aparelho,
            versão do sistema e do app, endereço IP). Ele não recebe seu nome,
            e-mail nem sua conta Apple, e <B>não recebe nada do seu registro</B>:
            nem doses, medicamento, peso, dados de saúde ou anotações. Uso isso
            só para abrir o app para quem assina. Veja as políticas de
            privacidade do RevenueCat (revenuecat.com/privacy) e da Apple.
          </P>
          <P>
            O app também guarda no iPhone a última resposta (o plano e as
            datas), para abrir sem perguntar de novo. Isso não faz parte do seu
            registro nem das exportações.
          </P>
        </Section>

        <Section id="saude">
          <H2>Apple Saúde</H2>
          <P>
            Só se você ligar nos Ajustes do app. O Fortwell lê o{" "}
            <B>peso corporal</B> do app Saúde e grava nele, como peso corporal,
            as pesagens que você anota. Nada além disso: nem doses,
            medicamento, efeitos colaterais, proteína ou treinos. Ler e gravar
            são chaves separadas, e o iOS pede sua permissão para cada uma.
          </P>
          <P>
            Isso acontece no aparelho, pelo iOS. Dados do app Saúde nunca são
            usados para anúncios ou análise, nunca vão para o RevenueCat nem
            para servidor algum, e eu nunca os recebo. Você pode parar de
            compartilhar a qualquer momento no app Saúde.
          </P>
        </Section>

        <Section id="o-que-voce-compartilha">
          <H2>O que sai do aparelho só quando você pede</H2>
          <UL>
            <li>
              <B>Exportações:</B> o arquivo CSV ou o relatório em PDF para quem
              prescreve é gerado no aparelho e entregue à folha de
              compartilhamento do iOS. Você escolhe o destino. O app apaga a
              própria cópia quando a folha fecha.
            </li>
            <li>
              <B>Arquivo de backup:</B> um arquivo com todo o seu registro,
              gerado no aparelho; você escolhe para onde vai. É texto legível e
              inclui dados de saúde, então guarde num lugar privado. Restaurar
              lê o arquivo que você escolher.
            </li>
          </UL>
        </Section>

        <Section id="widgets-pt">
          <H2>Widgets</H2>
          <P>
            Enquanto o teste ou a assinatura estiverem ativos, o app guarda no
            iPhone um pequeno resumo para os widgets da tela de início e da
            tela bloqueada (dia e hora da dose, último local de aplicação,
            registros da semana, proteína de hoje, treinos de força da semana
            e, em manutenção, sua situação em relação à sua linha). Ele nunca
            inclui o nome nem a dose do medicamento e não é enviado a lugar
            nenhum. Widgets da tela bloqueada aparecem sem desbloquear o
            aparelho; use-os só onde isso não for um problema.
          </P>
        </Section>

        <Section id="notificacoes">
          <H2>Notificações</H2>
          <P>
            Os lembretes são notificações locais, agendadas no aparelho. Dizem
            que é hora de anotar algo e nunca mostram o nome nem a dose do
            medicamento. O app não usa notificações remotas (push).
          </P>
        </Section>

        <Section id="apagar">
          <H2>Apagar seus dados</H2>
          <P>
            Dá para apagar tudo nos Ajustes do app, e apagar o app apaga o
            registro do seu iPhone. Exporte antes se quiser guardar uma cópia.
            Um backup que o iPhone já fez segue os ajustes da Apple. Para pedir
            que o registro da assinatura guardado pelo RevenueCat seja apagado,
            fale comigo (abaixo).
          </P>
        </Section>

        <Section id="nao-medico">
          <H2>Não é um serviço médico</H2>
          <P>
            O Fortwell registra o que você anota. Não dá conselho médico e
            nunca calcula nem recomenda dose.
          </P>
        </Section>

        <Section id="criancas">
          <H2>Crianças</H2>
          <P>
            O Fortwell não é feito para crianças e não coleta dados pessoais de
            ninguém. O registro da assinatura acima não identifica a pessoa.
          </P>
        </Section>

        <Section id="mudancas">
          <H2>Mudanças</H2>
          <P>
            Se esta política mudar, a data acima muda e a versão nova fica
            nesta página.
          </P>
        </Section>

        <P>
          Contato: <ContactLink />
        </P>
      </article>

      <FooterCard>
        Fortwell is a personal log for GLP-1 medication users, made by Gabriel
        Castro. It records what you enter and does not give medical advice.
      </FooterCard>
    </Page>
  );
}
