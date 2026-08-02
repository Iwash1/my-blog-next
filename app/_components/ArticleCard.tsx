import Link from "next/link";

type ArticleCardProps = {
  title: string;
  description: string;
  href: string;
};

export default function ArticleCard({
  title,
  description,
  href,
}: ArticleCardProps) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link href={href}>続きを読む</Link>
    </article>
  );
}
