"use client";

import { useState } from "react";

const initialArticles = [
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
];

export default function ArticleCreateExample() {
  // 記事の配列
  const [articles, setArticles] = useState(initialArticles);

  // 記事フォームへ入力されている値
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newHref, setNewHref] = useState("");

  // 新しい記事を追加する関数
  const addArticle = (title: string, description: string, href: string) => {
    const newArticle = {
      title: title,
      description: description,
      href: href,
    };

    setArticles((currentArticles) => {
      return [...currentArticles, newArticle];
    });
  };

  return (
    <section>
      <h2>記事追加</h2>

      <form
        onSubmit={(event) => {
          event.preventDefault();

          addArticle(newTitle, newDescription, newHref);

          setNewTitle("");
          setNewDescription("");
          setNewHref("");
        }}
      >
        <div>
          <label htmlFor="new-title">タイトル</label>
          <input
            id="new-title"
            type="text"
            value={newTitle}
            onChange={(event) => {
              setNewTitle(event.target.value);
            }}
            required
          />
        </div>

        <div>
          <label htmlFor="new-description">説明文</label>
          <textarea
            id="new-description"
            value={newDescription}
            onChange={(event) => {
              setNewDescription(event.target.value);
            }}
            required
          />
        </div>

        <div>
          <label htmlFor="new-href">記事のURL</label>
          <input
            id="new-href"
            type="text"
            value={newHref}
            onChange={(event) => {
              setNewHref(event.target.value);
            }}
            required
          />
        </div>

        <button type="submit">記事を追加</button>
      </form>

      <h2>記事一覧</h2>

      {articles.map((article) => {
        return (
          <article key={article.href}>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <p>{article.href}</p>
          </article>
        );
      })}
    </section>
  );
}
