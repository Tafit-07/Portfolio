import { useContext, useState, useEffect } from "react";
import { LangContext } from "../App";

export default function About() {
  const language = useContext(LangContext);
  const english = language.is === "en";

  const [packages, setPackages] = useState({});
  useEffect(() => {
    fetch("/../package.json")
      .then((req) => req.json())
      .then((res) => {
        setPackages(res.dependencies);
      });
  }, []);

  return (
    <div className="h-dvh md:pb-0 pb-10 md:pt-10">
      <h2 className="font-header px-2 font-black text-header">
        About<span className="text-main">.</span>
      </h2>
      <section>
        <h3 className="font-black px-2 font-header text-sub-header">
          Design<span className="text-blue">.</span>
        </h3>
        <p className="px-2">
          {english
            ? `For the design of the website I took inspiration from `
            : `Voor het design van de website heb ik inspirate gehaal uit `}

          <a
            className="hover:text-blue transition"
            target="_blank"
            href={
              english
                ? `https://en.wikipedia.org/wiki/De_Stijl`
                : `https://nl.wikipedia.org/wiki/De_Stijl`
            }
          >
            "<span className="font-icons select-none">󰖬</span>-
            <span className="italic">De Stijl</span>"
          </a>
          {english
            ? `. The contradt of the colours is great for user experiance and accesibility`
            : `. Het contrast van de kleuren is goed voor user experience en accesibility`}
        </p>
      </section>
      <section>
        <h3 className="font-black px-2 font-header text-sub-header">
          Packages
          <span className="text-blue">.</span>
        </h3>
        <ul className="p-2">
          {Object.entries(packages).map(([key, value], i) => {
            return (
              <li key={i} className="align-bottom">
                <a
                  target="_blank"
                  className="underline transition italic decoration-2 hover:decoration-blue decoration-black/0 before:content-[''] before:not-italic before:decoration-0 before:mr-3 before:font-icons before:select-none"
                  href={`https://www.npmjs.com/package/${key}`}
                >
                  {key}
                </a>
                <span className="text-xs align-bottom text-blue font-bold">
                  {value}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
