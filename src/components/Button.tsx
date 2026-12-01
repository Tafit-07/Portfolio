import type { ReactNode } from "react";

export default function Button({
  children,
  func,
}: {
  children: ReactNode;
  func: () => void;
}) {
  return (
    <button
      className="p-2 outline-taf forced-colors:text-link-text cursor-pointer text-light uppercase font-semibold transition bg-yellow outline-outline hover:bg-red active:bg-red"
      onClick={() => {
        func();
      }}
    >
      {children}
    </button>
  );
}
