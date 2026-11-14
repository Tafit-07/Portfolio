import { useContext } from "react";
import { LangContext } from "../../App";

export default function ToBeContinued() {
  const language = useContext(LangContext);
  const english = language.is === "en";
  return (
    <section className="md:pb-0 pb-10 md:pt-10 h-dvh snap-start snap-mandatory bg-red">
      <div className="">
        <div className="outline-taf p-2 outline-outline bg-white">
          <h2 className="font-header font-black text-header">
            {english ? "Future" : "Toekomst"}
            <span className="text-main">.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
