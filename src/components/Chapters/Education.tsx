import { useContext } from "react";
import BitAcademy from "../../assets/Bit Academy.svg";
import { LangContext } from "../../App";

export default function Education() {
  const language = useContext(LangContext);
  const english = language.is === "en";
  return (
    <section className="md:pb-0 pb-10 md:pt-10 h-dvh snap-start snap-mandatory bg-yellow">
      <div className="p-2 text-dark flex">
        <div className="">
          <h2 className="font-black font-header text-header">
            {english
              ? "Education (2024 - present)"
              : "Opleiding (2024 - heden)"}
          </h2>
          <div>
            <img className="py-4" src={BitAcademy} alt="" />
          </div>
          <p className="">
            {english ? `` : ``}
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam,
            omnis ipsa voluptas esse iusto inventore deserunt dignissimos sed
            fugit, eaque nostrum quasi. Minima corrupti tempora aliquam tempore
            earum saepe maiores.
          </p>
        </div>
      </div>
    </section>
  );
}
