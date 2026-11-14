import { LangContext } from "../App";
import { useContext } from "react";

export default function Projects() {
  const language = useContext(LangContext);
  const english = language.is === "en";
  return (
    <>
      <section className="md:pb-0 pb-10 md:pt-10 mx-auto">
        <h2 className="text-light font-header p-2 font-black text-header mb-2">
          {english ? "Projects" : "Projecten"}
          <span className="text-main">.</span>
        </h2>
      </section>
    </>
  );
}
