// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
    // GitHub Pagesの設定
    // ユーザー/組織ページの場合: 'https://username.github.io'
    // リポジトリページの場合: 'https://username.github.io/repository-name'
    site: "https://nobuta05.github.io",
    // リポジトリページの場合は以下のbaseも設定してください
    // base: '/repository-name',
    integrations: [mdx(), sitemap()],
    i18n: {
        defaultLocale: "en",
        locales: ["en", "ja"],
        routing: {
            prefixDefaultLocale: true,
        },
    },
});
