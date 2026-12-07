import Link from "next/link";

export default function TOC() {
  return (
    <div id="wd-toc">
      <h4>Miles-Kabilito Magoola</h4>
      <h6>
        The land of the sleepy and the home of the tired! Why does the sun go
        down at 3pm...
      </h6>
      <ul>
        <li>
          <Link
            id="wd-github"
            href="https://github.com/milesmagoola/webdev-client"
          >
            GitHub Repo - Client
          </Link>
        </li>
        <li>
          <Link
            id="wd-github"
            href="https://github.com/milesmagoola/webdev-server"
          >
            GitHub Repo - Server
          </Link>
        </li>
        <li>
          <Link id="wd-render" href="https://webdev-server-rt4b.onrender.com">
            Render Server
          </Link>
        </li>
      </ul>
      <ul>
        <li>
          <Link id="wd-toc-lab1-link" href="/labs/lab1">
            Lab 1
          </Link>
        </li>
        <li>
          <Link id="wd-toc-lab2-link" href="/labs/lab2">
            Lab 2
          </Link>
        </li>
        <li>
          <Link id="wd-toc-lab3-link" href="/labs/lab3">
            Lab 3
          </Link>
        </li>
        <li>
          <Link id="wd-toc-lab4-link" href="/labs/lab4">
            Lab 4
          </Link>
        </li>
        <li>
          <Link id="wd-toc-lab5-link" href="/labs/lab5">
            Lab 5
          </Link>
        </li>
        <li>
          <Link id="wd-toc-lab5-link" href="/labs/lab5">
            Lab 5
          </Link>
        </li>
        <li>
          <Link id="wd-toc-lab6-link" href="/labs/lab6">
            Lab 6
          </Link>
        </li>
        <li>
          <Link id="wd-toc-book-link" href="/book/ch1">
            Chapter 1
          </Link>
        </li>

        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
    </div>
  );
}
