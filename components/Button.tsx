import Link from "next/link";

type Variant = "dark" | "light" | "outline" | "gold";

const styles: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-dusk",
  light: "bg-white text-ink hover:bg-gold",
  outline: "border border-current text-current hover:bg-ink hover:text-white hover:border-ink",
  gold: "bg-gold text-ink hover:bg-ink hover:text-white",
};

export default function Button({
  href,
  children,
  variant = "dark",
  className = "",
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const cls = `inline-flex items-center justify-center gap-2 px-6 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${styles[variant]} ${className}`;
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
