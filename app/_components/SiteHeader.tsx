"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeButton from "./ThemeButton";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header>
      <h1>
        完全未経験でWeb系の仕事に
        <wbr />
        転職するまでのお話
      </h1>

      <p>完全未経験からWeb系を目指す学習記録</p>

      <ThemeButton />

      <nav>
        <ul>
          <li>
            <Link href="/" className={pathname === "/" ? "current" : undefined}>
              ホーム
            </Link>
          </li>

          <li>
            <Link
              href="/about"
              className={pathname === "/about" ? "current" : undefined}
            >
              自己紹介
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
