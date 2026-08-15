"use client";

import { useState } from "react";
import ArticleCard from "./ArticleCard";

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

export default function ArticleList() {
  const [inputText, setInputText] = useState("");
  const [searchText, setSearchText] = useState("");

  const keyword = searchText.trim().toLowerCase();

  const filteredArticles = articles.filter((article) => {
    return (
      article.title.toLowerCase().includes(keyword) ||
      article.description.toLowerCase().includes(keyword)
    );
  });

  return (
    <section>
      <h2>記事一覧</h2>

      <form
        className="article-search"
        onSubmit={(event) => {
          event.preventDefault();
          setSearchText(inputText);
        }}
      >
        <label htmlFor="article-search">記事を検索</label>
        <input
          id="article-search"
          type="search"
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
          placeholder="タイトルや内容で検索"
        />
        <button type="submit">検索</button>
      </form>

      <p aria-live="polite">
        {filteredArticles.length}件の記事が見つかりました。
      </p>

      {filteredArticles.length === 0 ? (
        <p>条件に合う記事はありませんでした。</p>
      ) : (
        filteredArticles.map((article) => {
          return (
            <ArticleCard
              key={article.href}
              title={article.title}
              description={article.description}
              href={article.href}
            />
          );
        })
      )}
    </section>
  );
}
