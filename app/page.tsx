import Link from "next/link";

const articles = [
  {
    title: "その1: ブログを作り始めました",
    description: "HTMLとCSSを使って、初めてのブログ制作を始めました。",
    href: "/articles/first",
  },
  {
    title: "その2: VS Codeを使ってみた",
    description: "初めてVS Codeを使って、HTMLファイルを作成しました。",
    href: "/articles/vscode",
  },
  {
    title: "その3: CSSで見た目を整えてみた",
    description: "CSSを使ってブログサイトの見た目を整えました。",
    href: "/articles/css",
  },
  {
    title: "その4: GitHubでコードを管理し始めた",
    description: "GitHubにてこのブログサイトのコード管理をし始めました。",
    href: "/articles/github",
  },
  {
    title: "その5: WSL2でLinux環境の構築に挑戦した",
    description:
      "WSL2を使ってLinux環境・仮想ローカルサーバーの構築に挑戦しました。",
    href: "/articles/linux",
  },
  {
    title: "その6: ディレクトリやファイルの権限について",
    description:
      "Ubuntuにおける、ディレクトリやファイルの権限について学びました。",
    href: "/articles/directory",
  },
];

export default function Home() {
  return (
    <>
      <main>
        <section className="home-intro">
          <h2>はじめに</h2>
          <p>
            このブログでは、IT関係完全未経験の自分がWeb系の仕事を目指して学んだことを記録していきます。
          </p>
        </section>

        <section>
          <h2>記事一覧</h2>

          {articles.map((article) => {
            return (
              <article key={article.href}>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <Link href={article.href}>続きを読む</Link>
              </article>
            );
          })}
        </section>
      </main>

      <footer>
        <p>&copy; 2026 イワシ「完全未経験でWeb系の仕事に転職するまでのお話」</p>
      </footer>
    </>
  );
}
