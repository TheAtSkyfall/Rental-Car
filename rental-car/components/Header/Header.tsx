import Image from "next/image";
import Link from "next/link";
import css from "./Header.module.css";
export default function Header() {
  return (
    <header>
      <div className={`container ${css.wrapperContentHeader}`}>
        <Link className="logo" href="/">
          <Image
            src="/Logo.svg"
            loading="eager"
            alt="Rental Car"
            width={104}
            height={16}
          />
        </Link>
        <nav aria-label="Main Navigation">
          <ul className={css.navigationList}>
            <li>
              <Link
                className={css.linkNavigationList}
                href={"/"}
                aria-label="Home"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={css.linkNavigationList}
                href={"/catalog"}
                aria-label="Catalog"
              >
                Catalog
              </Link>
            </li>
            <li>
              <Link
                className={css.linkNavigationList}
                href={"/favorite"}
                aria-label="Favorite"
              >
                Favorite
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
