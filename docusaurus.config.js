// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Mroczne Tajemnice",
  tagline: "Strona modyfikacji Mroczne Tajemnice i Mroczne Tajemnice 2.5",
  favicon: "img/images/MT_2.5_logo_WWW.png",

  scripts: [
    {
      src: "//gc.zgo.at/count.js",
      async: true,
      "data-goatcounter": "https://bezimienny111.goatcounter.com/count",
    },
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://www.mrocznetajemnice.pl",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "bezimienny111", // Usually your GitHub org/user name.
  projectName: "MroczneTajemniceSite", // Usually your repo name.
  deploymentBranch: "gh-pages",
  trailingSlash: false,
  onBrokenLinks: "warn",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "pl",
    locales: ["pl"],
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        sitemap: {
          ignorePatterns: ["/o-mt/straznicy-starej-kopalni", "/gothic-3"],
        },
        blog: {
          blogTitle: "Blog MT",
          blogDescription: "Artykuły i wywiady o tworzeniu Mrocznych Tajemnic.",
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "ignore",
          blogSidebarCount: 0,
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  plugins: [
    [
      "@docusaurus/plugin-content-blog",
      {
        id: "newsy",
        routeBasePath: "newsy",
        blogTitle: "Newsy Gothic",
        blogDescription:
          "Aktualności i wywiady ze świata Gothica i jego modyfikacji.",
        path: "./newsy",
        showReadingTime: true,
        onInlineTags: "warn",
        onInlineAuthors: "warn",
        onUntruncatedBlogPosts: "ignore",
        blogSidebarCount: 0,
      },
    ],
    "./plugins/blog-global-data",
    "docusaurus-plugin-image-zoom",
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "img/images/menu.png",
      colorMode: {
        respectPrefersColorScheme: true,
        disableSwitch: true,
      },
      navbar: {
        title: "",
        logo: {
          alt: "Mroczne Tajemnice",
          src: "img/images/MT_2.5_logo_WWW.png",
          width: 900,
          height: 357,
        },
        items: [
          {
            to: "/newsy",
            html: 'Newsy<span class="nav-series"> Gothic</span>',
            position: "left",
          },
          {
            to: "/blog",
            html: 'Blog<span class="nav-series"> MT</span>',
            position: "left",
          },
          {
            type: "dropdown",
            label: "O MT",
            position: "left",
            items: [
              {
                to: "/o-mt/opis",
                label: "Opis",
              },
              {
                to: "/o-mt/fabula",
                label: "Fabuła",
              },
              {
                to: "/o-mt/faq",
                label: "FAQ i RAQ MT 2.5",
              },
              {
                type: "html",
                value:
                  "<hr style='margin:4px auto;width:99%;border:none;border-top:1px solid #f0c060;'/>",
              },
              {
                to: "/o-mt/pradawni",
                label: "Pradawni",
              },
              {
                to: "/o-mt/straznicy-kopalni",
                label: "Obóz Strażników Kopalni",
              },
              {
                to: "/o-mt/przemytnicy",
                label: "Przemytnicy",
              },
              {
                to: "/o-mt/fanatycy",
                label: "Fanatycy",
              },
              {
                to: "/o-mt/lowcy-orkow",
                label: "Łowcy Orków",
              },
              {
                to: "/o-mt/swiat-uriziela",
                label: "Świat Uriziela",
              },
              {
                to: "/o-mt/pozostale-postacie",
                label: "Pozostałe postacie z MT",
              },
              {
                type: "html",
                value:
                  "<hr style='margin:4px auto;width:99%;border:none;border-top:1px solid #f0c060;'/>",
              },
              {
                to: "/o-mt/mechaniki",
                label: "Mechaniki",
              },
              {
                to: "/o-mt/lessons-learn",
                label: "Lessons Learned z produkcji MT 2.5",
              },
            ],
          },
          {
            to: "/historia",
            html: 'Kalendarium<span class="nav-series"> MT</span>',
            position: "left",
          },
          {
            to: "/autorzy",
            html: 'Autorzy<span class="nav-detail"> modyfikacji</span>',
            position: "left",
          },
          {
            type: "dropdown",
            html: 'Pomoc<span class="nav-detail"> Techniczna</span>',
            position: "left",
            items: [
              {
                to: "/pomoc-techniczna",
                label: "Pomoc Techniczna",
              },
              {
                to: "/pluginy-union",
                label: "Pluginy Union",
              },
            ],
          },
          {
            to: "/wsparcie",
            label: "Wsparcie",
            position: "left",
          },
          {
            to: "/pozostale-projekty",
            html: '<span class="nav-prefix">Pozostałe </span>Projekty',
            position: "left",
          },
          {
            to: "/gothic3/solucja",
            label: "Gothic 3",
            position: "left",
          },
          {
            type: "dropdown",
            label: "Kompendia",
            position: "left",
            items: [
              {
                to: "/disciples",
                label: "Disciples II",
              },
              {
                to: "/gorky17",
                label: "Gorky 17",
              },
              {
                to: "/alien-nations",
                label: "Alien Nations 2",
              },
            ],
          },
          {
            type: "dropdown",
            label: "Download",
            position: "right",
            items: [
              {
                label: "Mroczne Tajemnice 2.5",
                href: "https://sefaris.eu/mroczne-tajemnice-2-5",
              },
              {
                label: "Mroczne Tajemnice 2.02",
                href: "https://www.sefaris.eu/mroczne-tajemnice",
              },
              {
                label: "Union i Pluginy",
                href: "https://www.sefaris.eu/union/plugins",
              },
              {
                label: "DX11 by fyryNy (rekomendowany)",
                href: "https://github.com/fyryNy/GD3D11",
              },
              {
                label: "DX11 by kirides",
                href: "https://github.com/kirides/GD3D11/releases",
              },
              {
                label: "Legacy Alt Renderer",
                href: "https://github.com/SaiyansKing/Gothic-LegacyAltRenderer/releases",
              },
            ],
          },
          {
            type: "dropdown",
            label: "Solucje",
            position: "right",
            items: [
              {
                label: "Solucja 2.5",
                href: "https://mt.mody.sefaris.eu/#/",
              },
              {
                label: "Solucja 2.02",
                href: "pathname:///files/Solucja_MT.pdf",
              },
            ],
          },
          {
            type: "dropdown",
            label: "Zaprzyjaźnieni",
            position: "right",
            items: [
              {
                html: '<img src="/img/images/poziomka.png" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>PoziomkaZ (twórcy oryginału)',
                href: "https://poziomkaz.pl/",
              },
              {
                html: '<img src="/img/images/bezi.png" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>Bezi - YT/Mody Gothic',
                href: "https://discord.gg/hP2g4MQS5T",
                className: "discord-link",
              },
              {
                html: '<img src="/img/images/sefaris.webp" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>Sefaris',
                href: "https://discord.gg/9EVFJv5Uyf",
                className: "discord-link",
              },
              {
                html: '<img src="/img/images/gothicxmod.jpg" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>Gothic I: Amplified',
                href: "https://discord.gg/G2Qu6SuE5E",
                className: "discord-link",
              },
              {
                html: '<img src="/img/images/Simon.png" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>Simon Said',
                href: "https://discord.gg/QjfXQeb7a",
                className: "discord-link",
              },
              {
                html: '<img src="/img/images/Puna.png" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>Puna Family',
                href: "https://discord.gg/puna",
                className: "discord-link",
              },
              {
                html: '<img src="/img/images/runa.jpg" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>Runą i Mieczem',
                href: "https://discord.gg/SDNutEff7w",
                className: "discord-link",
              },
              {
                html: '<img src="/img/images/GothicUp.png" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>Gothic Up',
                href: "https://gothic.org.pl/",
              },
              {
                html: '<img src="/img/images/alternative.png" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>Gothic Alternative',
                href: "https://sanguine.pl/",
              },
              {
                html: '<img src="/img/images/vxm8qr5.png" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"/>fyryNy.net',
                href: "https://fyryny.net/?lang=pl",
              },
            ],
          },
        ],
      },
      footer: {
        style: "dark",
        links: [],
        copyright: `© ${new Date().getFullYear()} Mroczne Tajemnice — Prowadzone przez <a href="https://www.youtube.com/@Bezimienny111" target="_blank" rel="noopener noreferrer">Bezimienny111</a> | Mod oryginalnie stworzony przez <a href="https://poziomkaz.pl/" target="_blank" rel="noopener noreferrer"><img src="/img/images/poziomka.png" alt="" style="width:13px;height:13px;vertical-align:middle;margin-right:4px;"/>PoziomkaZ</a><br/><small>Gothic™ oraz Gothic II™ są zastrzeżonymi znakami towarowymi firmy THQ Nordic GmbH. Mroczne Tajemnice jest nieoficjalną, niekomercyjną modyfikacją tworzoną przez fanów i nie jest powiązana ani zatwierdzona przez THQ Nordic GmbH ani Piranha Bytes.</small>`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      zoom: {
        selector:
          ".markdown img:not(.screenshot-gallery img):not(.screenshot-gallery-hd img)",
        config: {
          margin: 100,
        },
        background: {
          light: "rgba(0, 0, 0, 0.8)",
          dark: "rgba(0, 0, 0, 0.9)",
        },
      },
    }),
};

export default config;
