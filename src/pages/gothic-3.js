import Head from "@docusaurus/Head";
import { Redirect } from "@docusaurus/router";

const destination = "/gothic3/solucja";

export default function Gothic3() {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      </Head>
      <Redirect to={destination} />
      <a href={destination}>Gothic 3 — solucja</a>
    </>
  );
}
