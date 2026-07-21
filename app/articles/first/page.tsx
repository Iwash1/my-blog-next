import Link from "next/link";

export default function FirstArticle() {
    return (
        <>
            <header>
                <h1>完全未経験でWeb系の仕事に転職するまでのお話</h1>
                <p>完全未経験からWeb系を目指す学習記録</p>

                <nav>
                    <ul>
                        <li><Link href="/">ホーム</Link></li>
                        <li><Link href="/about">自己紹介</Link></li>
                    </ul>
                </nav> 
            </header>

            <main>
                <article>
                    <h2>その1: ブログを作り始めました</h2>

                    <p>
                        2026年6月1日から、自分だけのブログサイトを作り始めました。
                    </p>

                    <p>
                        まだHTMLやCSSについて分からないことも多いですが、
                        実際に手を動かしながら、少しずつWeb制作に慣れていきたいと思っています。
                    </p>

                    <h3>今回やったこと</h3>

                    <ul>
                        <li>VS Codeを使ってHTMLファイルを作成した</li>
                        <li>トップページを作った</li>
                        <li>自己紹介ページを作った</li>
                        <li>記事ページを作り始めた</li>
                    </ul>
                    
                    <h3>今の感想</h3>
                    
                    <p>
                        別のページに移動出来るようになると、
                        少しずつサイトらしくなってきた実感が湧き、
                        楽しさと達成感を感じています。
                        しかし、焦らずに無理のないペースで続けることが自分にとって大切だと思っているので、
                        これから少しずつ学んでいきたいと思います。
                    </p>

                    <p>
                        <Link href="/">記事一覧へ戻る</Link>
                    </p>
                </article>
            </main>

            <footer>
                <p>&copy; 2026 イワシ「完全未経験でWeb系の仕事に転職するまでのお話」</p>
            </footer>
        </>
    )
}

