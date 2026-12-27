import Head from "@docusaurus/Head";
import { Redirect } from "@docusaurus/router";

const destination = "/o-mt/straznicy-kopalni";

export default function StraznicyStarejKopalni() {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      </Head>
      <Redirect to={destination} />
      <a href={destination}>Obóz Strażników Kopalni</a>
    </>
  );
}
