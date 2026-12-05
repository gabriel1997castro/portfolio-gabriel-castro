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
  UL,
  siteUrl,
} from "../../memoverse/_components/text";

const title = "Privacy Policy — Money Broadsheet Uploader";
const description =
  "How Money Broadsheet Uploader uses YouTube data: it only uploads videos to the owner's channel, keeps its access on the owner's computer and shares nothing.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    title,
    description,
    siteName: "Gabriel Castro",
    url: siteUrl("/money-broadsheet/privacy"),
  },
  alternates: { canonical: siteUrl("/money-broadsheet/privacy") },
};

export default function MoneyBroadsheetPrivacyPage() {
  return (
    <Page>
      <article lang="en">
        <H1>Money Broadsheet Uploader Privacy Policy</H1>

        <P>Last updated: December 5, 2026.</P>

        <P className="text-lg">
          <B>Money Broadsheet Uploader</B> is a private tool, made by Gabriel
          Castro, that uploads videos to the{" "}
          <InLink href="https://www.youtube.com/@TheMoneyBroadsheet">
            The Money Broadsheet
          </InLink>{" "}
          YouTube channel. It is used only by the channel&apos;s owner.
        </P>

        <Section id="youtube-api">
          <H2>YouTube API Services</H2>
          <P>
            The tool uses YouTube API Services. By using it you agree to the{" "}
            <InLink href="https://www.youtube.com/t/terms">
              YouTube Terms of Service
            </InLink>
            . Google&apos;s use of data is described in the{" "}
            <InLink href="https://policies.google.com/privacy">
              Google Privacy Policy
            </InLink>
            .
          </P>
        </Section>

        <Section id="what-it-accesses">
          <H2>What it accesses</H2>
          <P>With the permission the channel owner grants through Google, it:</P>
          <UL>
            <li>uploads videos, with their title, description and thumbnail;</li>
            <li>reads the channel&apos;s name and ID, to confirm it is posting to the right channel.</li>
          </UL>
          <P>
            It does not read comments, subscribers, viewers&apos; data or any
            other account. It collects no personal data from anyone.
          </P>
        </Section>

        <Section id="storage">
          <H2>Where the access is kept</H2>
          <P>
            The authorization Google returns is stored only on the owner&apos;s
            computer, in a file readable only by that user. It is never sent to
            any server other than Google&apos;s, never shared and never sold.
          </P>
        </Section>

        <Section id="revoke">
          <H2>Revoking access</H2>
          <P>
            The channel owner can remove the tool&apos;s access at any time on
            the{" "}
            <InLink href="https://myaccount.google.com/permissions">
              Google security settings page
            </InLink>
            . Deleting the stored authorization removes it from the computer.
          </P>
        </Section>

        <Section id="changes">
          <H2>Changes</H2>
          <P>
            If this policy changes, the date above changes and the new version
            stays on this page.
          </P>
        </Section>

        <P>
          Contact: <InLink href="/contact">gabrielgcastro.com/contact</InLink>
        </P>
      </article>

      <FooterCard>
        Money Broadsheet Uploader is a private tool for one YouTube channel. It
        is not affiliated with or endorsed by YouTube or Google.
      </FooterCard>
    </Page>
  );
}
