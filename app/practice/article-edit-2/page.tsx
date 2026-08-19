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

export default function ArticleEditExample() {
  // 記事配列
  const [articles, setArticles] = useState(initialArticles);

  // 現在編集中の記事
  const [editingHref, setEditingHref] = useState("");

  // 編集フォームに入力されているタイトル
  const [editTitle, setEditTitle] = useState("");

  // 編集フォームに入力されている説明文
  const [editDescription, setEditDescription] = useState("");

  // 対象の記事のタイトルと説明文を編集する関数
  const editArticle = (
    targetHref: string,
    newTitle: string,
    newDescription: string,
  ) => {
    setArticles((currentArticles) => {
      return currentArticles.map((article) => {
        if (article.href === targetHref) {
          return {
            ...article,
            title: newTitle,
            description: newDescription,
          };
        }

        return article;
      });
    });
  };

  return (
    <section>
      <h2>記事一覧</h2>

      {articles.map((article) => {
        return (
          <article key={article.href}>
            <h3>{article.title}</h3>
            <p>{article.description}</p>

            <button
              type="button"
              onClick={() => {
                setEditingHref(article.href);
                setEditTitle(article.title);
                setEditDescription(article.description);
              }}
            >
              編集
            </button>
          </article>
        );
      })}

      {editingHref !== "" && (
        <form
          onSubmit={(event) => {
            event.preventDefault();

            editArticle(editingHref, editTitle, editDescription);
          }}
        >
          <h2>記事編集</h2>

          <div>
            <label htmlFor="edit-title">新しいタイトル</label>

            <input
              id="edit-title"
              type="text"
              value={editTitle}
              onChange={(event) => {
                setEditTitle(event.target.value);
              }}
            />
          </div>

          <div>
            <label htmlFor="edit-description">新しい説明文</label>

            <textarea
              id="edit-description"
              value={editDescription}
              onChange={(event) => {
                setEditDescription(event.target.value);
              }}
            />
          </div>

          <button type="submit">保存</button>
        </form>
      )}
    </section>
  );
}
