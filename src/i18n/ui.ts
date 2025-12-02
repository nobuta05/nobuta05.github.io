export const languages = {
	en: 'English',
	ja: '日本語',
};

export const defaultLang = 'en';

export const ui = {
	en: {
		'site.title': 'Astro Blog',
		'site.description': 'Welcome to my website!',
		'nav.home': 'Home',
		'nav.blog': 'Blog',
		'nav.about': 'About',
		'home.title': 'Hello, Astronaut!',
		'home.welcome': 'Welcome to the official Astro blog starter template. This template serves as a lightweight, minimally-styled starting point for anyone looking to build a personal website, blog, or portfolio with Astro.',
		'home.integrations': 'This template comes with a few integrations already configured in your astro.config.mjs file. You can customize your setup with Astro Integrations to add tools like Tailwind, React, or Vue to your project.',
		'home.ideas': 'Here are a few ideas on how to get started with the template:',
		'home.idea1': 'Edit this page in src/pages/index.astro',
		'home.idea2': 'Edit the site header items in src/components/Header.astro',
		'home.idea3': 'Add your name to the footer in src/components/Footer.astro',
		'home.idea4': 'Check out the included blog posts in src/content/blog/',
		'home.idea5': 'Customize the blog post page layout in src/layouts/BlogPost.astro',
		'home.havefun': 'Have fun! If you get stuck, remember to read the docs or join us on Discord to ask questions.',
		'home.template': 'Looking for a blog template with a bit more personality? Check out astro-blog-template by Maxi Ferreira.',
		'about.title': 'About Me',
		'about.description': 'Lorem ipsum dolor sit amet',
	},
	ja: {
		'site.title': 'Astroブログ',
		'site.description': '私のウェブサイトへようこそ！',
		'nav.home': 'ホーム',
		'nav.blog': 'ブログ',
		'nav.about': '自己紹介',
		'home.title': 'こんにちは、宇宙飛行士！',
		'home.welcome': '公式のAstroブログスターターテンプレートへようこそ。このテンプレートは、Astroで個人のウェブサイト、ブログ、ポートフォリオを構築したい人のための、軽量で最小限のスタイルの出発点です。',
		'home.integrations': 'このテンプレートには、astro.config.mjsファイルにいくつかの統合がすでに設定されています。Astro Integrationsを使用して、TailwindやReact、Vueなどのツールをプロジェクトに追加できます。',
		'home.ideas': 'テンプレートを使い始めるためのアイデアをいくつか紹介します：',
		'home.idea1': 'src/pages/index.astroでこのページを編集する',
		'home.idea2': 'src/components/Header.astroでサイトヘッダー項目を編集する',
		'home.idea3': 'src/components/Footer.astroのフッターに名前を追加する',
		'home.idea4': 'src/content/blog/に含まれているブログ投稿を確認する',
		'home.idea5': 'src/layouts/BlogPost.astroでブログ投稿ページのレイアウトをカスタマイズする',
		'home.havefun': '楽しんでください！困ったときは、ドキュメントを読むか、Discordに参加して質問してください。',
		'home.template': 'もう少し個性的なブログテンプレートをお探しですか？Maxi FerrieraのAstro-blog-templateをチェックしてください。',
		'about.title': '自己紹介',
		'about.description': 'Lorem ipsum dolor sit amet',
	},
} as const;
