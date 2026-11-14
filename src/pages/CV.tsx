import Button from "../components/Button";
import CVcomp from "../components/CVcomp";
import { LangContext } from "../App";
import { useContext } from "react";

export default function CV() {
  const language = useContext(LangContext);
  const english = language.is === "en";
  return (
    <div
      id="nav-margin"
      className="min-h-dvh md:pb-0 pb-10 md:pt-10 flex flex-col md:flex-row"
    >
      <section id="page-content" className=" text-light px-2">
        <h2 className="font-header font-black text-header mb-2">
          Curriculum Vitea
          <span className="text-blue">.</span>
        </h2>

        <p className="mb-2">
          {`${english ? "If you wish to download the CV make sure to select" : "Als je het CV wildt downloaden selecteer dan"}`}{" "}
          <span className="font-header bg-blue outline-outline outline-taf px-1 font-bold">
            {english ? "Save as PDF" : "Opslaan als PDF"}
          </span>{" "}
          {english
            ? "on the print interface. Be sure to wait a bit, It can take a while"
            : "in het print vak. wacht even tot het geladen is, het kan even duren"}
        </p>
        <Button
          func={() => {
            window.print();
          }}
        >
          [ {english ? "Print/Download" : "Printen/Downloaden"} ]
        </Button>
      </section>
      <div
        id="box"
        className="flex flex-col bg-red min-h-full outline-taf outline-outline md:border-t-0 mt-4 md:mt-0 md:h-auto backdrop-blur-md items-center justify-center"
      >
        <CVcomp></CVcomp>
      </div>
    </div>
  );
}
