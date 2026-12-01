import { useState } from "react";

export default function CodeBlock({ children, lang }) {
  const [copy, setCopy] = useState(false);

  return (
    <pre className="outline-taf bg-yellow outline-outline mx-3 bg-white p-2 font-jetbrains my-1 relative">
      <button
        className={`absolute top-0 right-0 outline-outline cursor-pointer transition hover:bg-blue outline-taf ${copy ? "bg-blue" : "bg-red"} px-1`}
        onClick={() => {
          navigator.clipboard.writeText(children.toString());
          setCopy(true);
          setTimeout(() => {
            setCopy(false);
          }, 1000);
        }}
      >
        <span className={`font-icons select-none`}>{copy ? "󰄬" : ""}</span>
      </button>
      <span className="select-none font-icons">
        {lang === "terminal" ? " " : ""}
      </span>
      <code className="">{children}</code>
    </pre>
  );
}
