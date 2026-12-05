import { Metadata } from "next";
import {
  B,
  FooterCard,
  H1,
  H2,
  InLink,
  Page,
  P,
  Section,
  siteUrl,
} from "../memoverse/_components/text";

const title = "Money Broadsheet Uploader";
const description =
  "A private tool that uploads videos produced for The Money Broadsheet YouTube channel, using the YouTube Data API.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Gabriel Castro",
    url: siteUrl("/money-broadsheet"),
  },
  alternates: { canonical: siteUrl("/money-broadsheet") },
};

export default function MoneyBroadsheetPage() {
  return (
    <Page>
      <article lang="en">
        <H1>Money Broadsheet Uploader</H1>

        <P className="text-lg">
          <B>Money Broadsheet Uploader</B> is a private publishing tool made by
          Gabriel Castro, an independent developer. It uploads the videos made
          for the{" "}
          <InLink href="https://www.youtube.com/@TheMoneyBroadsheet">
            The Money Broadsheet
          </InLink>{" "}
          YouTube channel, with their title, description and thumbnail, using
          the YouTube Data API.
        </P>

        <Section id="who">
          <H2>Who uses it</H2>
          <P>
            Only the owner of the channel. It is not offered to the public, has
            no sign-up and does not access anyone else&apos;s account.
          </P>
        </Section>

        <Section id="privacy">
          <H2>Privacy</H2>
          <P>
            See the <InLink href="/money-broadsheet/privacy">privacy policy</InLink>.
          </P>
        </Section>
      </article>

      <FooterCard>
        Money Broadsheet Uploader uses YouTube API Services. By using it you
        agree to the YouTube Terms of Service (youtube.com/t/terms).
      </FooterCard>
    </Page>
  );
}
