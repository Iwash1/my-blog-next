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
  {
    title: "その3: JavaScriptを勉強しました",
    description: "JavaScriptの配列やオブジェクトを勉強しました。",
    href: "/articles/javascript",
  },
];

export default function ArticleDeleteStepExample() {
  const [articles, setArticles] = useState(initialArticles);

  const deleteArticle = (deleteHref: string) => {
    setArticles((currentArticles) => {
      return currentArticles.filter((article) => {
        return article.href !== deleteHref;
      });
    });
  };

  return (
    <section>
      <h2>記事削除・段階練習</h2>

      {articles.map((article) => {
        return (
          <article key={article.href}>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <p>{article.href}</p>

            <button
              type="button"
              onClick={() => {
                deleteArticle(article.href);
              }}
            >
              削除
            </button>
          </article>
        );
      })}
    </section>
  );
}
