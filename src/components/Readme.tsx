import { useEffect, useState, useContext } from "react";
import Markdown from "react-markdown";
import { LangContext } from "../App";
import CodeBlock from "./CodeBlock";

export default function Readme() {
  const [readme, setReadme] = useState("");
  const [readmeNL, setReadmeNL] = useState("");
  const language = useContext(LangContext);
  const english = language.is === "en";
  useEffect(() => {
    fetch("README.md")
      .then((req) => req.text())
      .then((res) => {
        setReadme(res);
      });
    fetch("README.nl.md")
      .then((req) => req.text())
      .then((res) => {
        setReadmeNL(res);
      });
  }, []);

  function Link({ href, children }) {
    if (href.split(".").includes("README")) {
      let link = children.props.src.split("/");
      link[5] = "64.png";
      link = link.join("/");
      return (
        <span className="flex transition-all text-center items-center select-none">
          <button
            className="m-2 ml-1 cursor-pointer"
            onClick={() => {
              language.set("nl");
            }}
          >
            <img
              className={`aspect-3/2 object-cover h-8 -m-[2px] transition outline-outline outline-taf -outline-offset-2 ${english ? "scale-80 hover:scale-100" : "scale-100 hover:scale-110"}`}
              alt="nl"
              src="https://flagsapi.com/NL/flat/64.png"
            />
          </button>
          <button
            className="m-2 cursor-pointer"
            onClick={() => {
              language.set("en");
            }}
          >
            <img
              className={`aspect-3/2 object-cover h-8 -m-[2px] transition outline-outline outline-taf -outline-offset-2 ${english ? "scale-100 hover:scale-110" : "scale-80 hover:scale-100"}`}
              src="https://flagsapi.com/GB/flat/64.png"
              alt="en"
            />
          </button>
        </span>
      );
    } else if (
      !href.split("/").includes("http:") &&
      !href.split("/").includes("https:")
    ) {
      return (
        <a
          className="underline w-fit transition italic decoration-2 decoration-black hover:decoration-red"
          href={href}
        >
          {children}
        </a>
      );
    } else {
      return (
        <a
          className="underline w-fit transition italic decoration-2 decoration-black hover:decoration-blue before:decoration-0 before:content-[''] before:mr-1 before:select-none before:font-icons before:not-italic"
          target="_blank"
          href={href}
        >
          {children}
        </a>
      );
    }
  }

  return (
    <>
      <Markdown
        components={{
          h1(props) {
            const { children } = props;
            return (
              <h2
                id={children?.toString().toLowerCase().replaceAll(" ", "-")}
                className="text-sub-header px-2 font-black font-header"
              >
                {children}
                <span className="text-blue">.</span>
              </h2>
            );
          },
          h2(props) {
            const { children } = props;
            return (
              <h3
                id={children?.toString().toLowerCase().replaceAll(" ", "-")}
                className="text-sub-sub-header px-2 font-black font-header"
              >
                {children}
                <span className="text-blue">.</span>
              </h3>
            );
          },
          h3(props) {
            const { children } = props;
            return (
              <h4
                id={children?.toString().toLowerCase().replaceAll(" ", "-")}
                className="text-sub-sub-sub-header px-2 font-black font-header"
              >
                {children}
                <span className="text-blue">.</span>
              </h4>
            );
          },
          code(props) {
            const { children, className } = props;
            const lang = className?.slice(9);
            return <CodeBlock lang={lang}>{children}</CodeBlock>;
          },
          ul(props) {
            const { children } = props;
            return <ul className="mx-2">{children}</ul>;
          },
          li(props) {
            const { children } = props;
            if (children.constructor === String) {
              return (
                <li className="w-fit">
                  <span className="mr-1 select-none font-icons">󰧞</span>
                  {children}
                </li>
              );
            } else if (children[1] != undefined) {
              return <li>{children}</li>;
            } else {
              return (
                <li className="w-fit">
                  <span className="mr-1 select-none font-icons">󱞩</span>
                  {children}
                </li>
              );
            }
          },
          ol(props) {
            const { children } = props;
            return (
              <ol className="mx-2 list-inside list-decimal">{children}</ol>
            );
          },
          p(props) {
            const { children } = props;
            return <p className="px-2 w-fit">{children}</p>;
          },
          a(props) {
            const { children, href } = props;
            return <Link href={href}>{children}</Link>;
          },
        }}
      >
        {english ? `${readme}` : `${readmeNL}`}
      </Markdown>
    </>
  );
}
