import Link from "next/link";

export default function Home() {
  return (
    <>
      <header>
        <h1>完全未経験でWeb系の仕事に転職するまでのお話</h1>
        <p>完全未経験からWeb系を目指す学習記録</p>

        <nav>
          <ul>
            <li>
              <Link href="/" className="current">
                ホーム
              </Link>
            </li>
            <li>
              <Link href="/about">自己紹介</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section>
          <h2>はじめに</h2>
          <p>
            このブログでは、IT関係完全未経験の自分がWeb系の仕事を目指して学んだことを記録していきます。
          </p>
        </section>

        <section>
          <h2>記事一覧</h2>

          <article>
            <h3>その1: ブログを作り始めました</h3>
            <p>HTMLとCSSを使って、初めてのブログ制作を始めました。</p>
            <Link href="/articles/first">続きを読む</Link>
          </article>

          <article>
            <h3>その2: VS Codeを使ってみた</h3>
            <p>初めてVS Codeを使って、HTMLファイルを作成しました。</p>
            <Link href="/articles/vscode">続きを読む</Link>
          </article>

          <article>
            <h3>その3: CSSで見た目を整えてみた</h3>
            <p>CSSを使ってブログサイトの見た目を整えました。</p>
            <Link href="/articles/css">続きを読む</Link>
          </article>

          <article>
            <h3>その4: GitHubでコードを管理し始めた</h3>
            <p>GitHubにてこのブログサイトのコード管理をし始めました。</p>
            <Link href="/articles/github">続きを読む</Link>
          </article>

          <article>
            <h3>その5: WSL2でLinux環境の構築に挑戦した</h3>
            <p>
              WSL2を使ってLinux環境・仮想ローカルサーバーの構築に挑戦しました。
            </p>
            <Link href="/articles/linux">続きを読む</Link>
          </article>

          <article>
            <h3>その6: ディレクトリやファイルの権限について</h3>
            <p>
              Ubuntuにおける、ディレクトリやファイルの権限について学びました。
            </p>
            <Link href="/articles/directory">続きを読む</Link>
          </article>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 イワシ「完全未経験でWeb系の仕事に転職するまでのお話」</p>
      </footer>
    </>
  );
}
