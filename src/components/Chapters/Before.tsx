import { useContext } from "react";
import { LangContext } from "../../App";

export default function Before() {
  const language = useContext(LangContext);
  const english = language.is === "en";
  return (
    <section className="md:pb-0 pb-10 md:pt-10 h-dvh snap-start snap-mandatory bg-blue">
      <div className="p-2 text-dark flex">
        <div className="">
          <h2 className="font-black font-header text-header">
            {english ? "Before" : "Voor"}
          </h2>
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
