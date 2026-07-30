import ArticleList from "./_components/ArticleList";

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

        <ArticleList />
      </main>

      <footer>
        <p>&copy; 2026 イワシ「完全未経験でWeb系の仕事に転職するまでのお話」</p>
      </footer>
    </>
  );
}
