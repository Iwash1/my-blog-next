import Link from "next/link";

export default function About() {
    return (
        <>
            <header>
                <h1>完全未経験でWeb系の仕事に転職するまでのお話</h1>
                <p>完全未経験からWeb系を目指す学習記録</p>

                <nav>
                    <ul>
                        <li><Link href="/">ホーム</Link></li>
                        <li><Link href="/about" className="current">自己紹介</Link></li>
                    </ul>
                </nav> 
            </header>

            <main>
                <article>
                    <section>
                        <h2>自己紹介</h2>

                        <p>
                            初めまして。このブログを書いているイワシといいます。現在、完全未経験の状態からWeb系の仕事に就けることを目指して、HTML・CSS・JavaScriptを少しずつ学び始めています。具体的には、分からないところは補助ツールとしてChatGPTやCodexを使用し相談しながら、実際に自分でコードを書き、各表示や動作確認をしながらブログサイトを制作しています。
                        </p>
                    </section>

                    <section>
                        <h2>このブログについて</h2>

                        <p>
                            このブログでは、学習したことや、実際にブログサイトを作る中で気づいたこと・思ったことを記録していきます。まだ分からないことも多いですが、無理のないペースで続けていきたいと思っています。
                        </p>
                    </section>

                    <section>
                        <h2>今学んでいること</h2>

                            <ul>
                                <li>HTMLでページの構造を作ること</li>
                                <li>CSSで見た目を整えること</li>
                                <li>JavaScriptでページに動きを付けること</li>
                                <li>GitHubでコードを管理すること</li>
                                <li>WSL2を使用して仮想サーバーの構築をすること</li>
                            </ul>
                    </section>

                    <section>
                        <h2>これからやりたいこと</h2>

                        <p>
                            まずは自分だけのブログサイトを完成させることが目標です。その後、記事ページを増やしたり、スマホでも見やすいデザインにしたり、少しずつ改善していきたいです。
                        </p>
                    </section>

                    <p>
                        <Link href="/">記事一覧に戻る</Link>
                    </p>
                </article>
            </main>

            <footer>
                <p>&copy; 2026 イワシ「完全未経験でWeb系の仕事に転職するまでのお話」</p>
            </footer>
        </>
    )
}

