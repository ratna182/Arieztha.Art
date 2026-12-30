import Link from "next/link";
import h from "@/components/malam/halaman.module.css";

export interface Crumb {
  name: string;
  path: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={h.remah}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path}>
              {isLast ? (
                <span aria-current="page" style={{ display: "inline-block", padding: "8px 0" }}>
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path}>{item.name}</Link>{" "}
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
