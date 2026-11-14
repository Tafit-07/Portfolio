import TaFit from "../assets/TaFit.jpeg";
import "../print.css";
import {
  IconsContext,
  LangContext,
  ProjectsContext,
  SkillsContext,
} from "../App";
import { useContext } from "react";
import { lilDevil } from "react-ascii-text";
import CVProjects from "./CVProjects";

export default function CVcomp() {
  const now = new Date();
  const language = useContext(LangContext)!;
  const english = language.is === "en";
  const birth = new Date(2007, 9, 29, 13, 25);
  const skills = useContext(SkillsContext);
  const icons = useContext(IconsContext);
  const projects = useContext(ProjectsContext);

  return (
    <div
      id="page"
      className="bg-[#fff] overflow-hidden outline-4 scale-40 -my-80 md:-mx-40 md:scale-45 md:-my-60 lg:-mx-20 lg:scale-60 lg:-my-50 xl:mx-0 xl:scale-70 xl:-my-30 min-w-[21cm] min-h-[29.7cm] max-w-[21cm] max-h-[29.7cm]"
    >
      <div className="absolute bottom-0 right-0 origin-bottom-right h-[1cm] rotate-90 translate-x-[-1cm] bg-blue outline-taf outline-outline w-fit text-nowrap flex justify-center items-center">
        <p className="text-[0.6rem] opacity-50 font-light p-2 px-[0.5cm]">
          Ver: {language.is}-{now.getFullYear().toString().slice(2)}.
          {now.getMonth() + 1}.{now.getDate()}
        </p>
      </div>
      <div className="grid grid-cols-12 h-[29.7cm] text-xs overflow-hidden">
        <div className="col-span-4 mr-0.5 outline-taf outline-outline">
          <div>
            <div className="overflow-hidden select-none">
              <img src={TaFit} alt="TaFit" />
            </div>
            <div className="pl-[1cm] p-2 outline-taf outline-outline bg-blue">
              <h3 className="text-xl font-black font-header">
                {english ? "Details" : "Personalia"}
              </h3>
              <ul className="grid gap-1">
                <li>
                  <span className="font-icons select-none"></span> Tijn.A.Fit
                  {english ? "(Taf)" : ""}
                </li>
                <li>
                  <span className="font-icons select-none"></span>{" "}
                  {`${english ? "10-29-2007" : "29-10-2007"}(${now.getFullYear() - birth.getFullYear()})`}
                </li>
                <li>
                  <span className="font-icons select-none"></span>{" "}
                  {`${english ? "Netherlands, Drenthe" : "Drenthe, Gieten"}`}
                </li>
                <li>
                  <span className="font-icons select-none"></span>{" "}
                  Tijn.a.fit@gmail.com
                </li>
                <li>
                  <span className="font-icons select-none"></span>{" "}
                  {window.location.host}
                </li>
              </ul>
            </div>
            <div className="pl-[1cm] p-2 mt-1 outline-taf outline-outline bg-red">
              <h3 className="text-xl font-black font-header">
                {english ? "Education" : "Opleidingen"}
              </h3>
              <ul className="grid gap-1">
                <li>
                  MBO 4 - Bit Academy - Groningen (2024 -{" "}
                  {english ? "present" : "heden"})
                </li>
                <li>MAVO - Dr.Nassau College - Gieten (2020 - 2024)</li>
              </ul>
            </div>
            <div className="pl-[1cm] p-2 mt-1 outline-taf outline-outline bg-[#fff]">
              <h3 className="text-xl font-black font-header">
                {english ? "Skills" : "Vaardigheden"}
              </h3>
              <h4 className="text-lg font-header font-black">
                {english ? "Soft Skills" : "Soft Skills"}
              </h4>
              <ul className="grid gap-1">
                <li>
                  <span className="font-icons select-none"></span> Problem
                  solving
                </li>
                <li>
                  <span className="font-icons select-none">󰣁</span> Adaptability
                </li>
                <li>
                  <span className="font-icons select-none">󰏖</span> Organization
                </li>
              </ul>
              <h4 className="text-lg font-header font-black">
                {english ? "Hard Skills" : "Hard Skills"}
              </h4>
              <ul className="grid gap-1">
                {skills.map((skill, i) => {
                  return (
                    <li key={i}>
                      <span className="font-icons select-none">
                        {icons[skill].icon}
                      </span>{" "}
                      {icons[skill].name}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="pl-[1cm] p-2 mt-1 outline-taf outline-outline bg-yellow ">
              <h3 className="text-xl font-black font-header">
                {english ? "Languages" : "Talen"}
              </h3>
              <ul className="grid gap-1">
                <li>
                  <span className="font-icons select-none">󰧱</span>{" "}
                  {english ? "Dutch(native)" : "Nederlands(native)"}
                </li>
                <li>
                  <span className="font-icons select-none">󰡗</span>{" "}
                  {english ? "English(professional)" : "Engels(professioneel)"}
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-span-8 ml-0.5">
          <div className="flex w-full z-10 items-end px-[1cm] pt-[1cm] outline-taf bg-yellow outline-outline p-8">
            <h2 className="text-7xl font-header font-black">
              T<span className="text-main">.</span>A
              <span className="text-main">.</span>Fit
            </h2>
            <sub>Front-end Developer</sub>
          </div>
          <div className="flex flex-row-reverse h-full">
            <div className="flex flex-col mt-1 justify-between h-full outline-taf outline-outline w-[1cm] bg-[#fff] bottom-0">
              <div>
                <div className="h-50 bg-[#fff] outline-taf outline-outline"></div>
                <div className="w-[1cm] aspect-square bg-red mt-1 outline-taf outline-outline"></div>
                <div className="w-[1cm] aspect-1/2 bg-black outline-taf outline-outline mt-1"></div>
              </div>
            </div>
            <div>
              <p className="p-2">
                {english
                  ? `I am a goal‑oriented and detail‑focused Web Development student with a strong interest in Front‑end development. I enjoy creating user‑friendly and visually appealing websites. I also love puzzling with code and discovering how software works behind the scenes. When building websites, I pay attention not only to the visual design but also to usability and the finer details. I am motivated to continue developing my technical skills and to keep challenging myself.`
                  : `Ik ben een doelgerichte en zorgvuldige student Web Developer met een interesse in Front-end development. Ik haal veel plezier uit het bouwen van gebruiksvriendelijke en visueel aantrekkelijke websites. Daarnaast vind ik het leuk om te puzzelen met code en te ontdekken hoe software precies werkt. Bij het bouwen van websites let ik niet alleen op het uiterlijk, maar ook op gebruiksvriendelijkheid en details. Ik ben gemotiveerd om mijn technische vaardigheden verder te ontwikkelen en mezelf te blijven uitdagen.`}
              </p>
              <div className="outline-taf outline-outline bg-red p-1">
                <h3 className="text-3xl font-header font-black">
                  {english ? "Projects" : "Projecten"}
                </h3>
              </div>
              <CVProjects projects={projects}></CVProjects>
              <div className="outline-taf outline-outline bg-blue mt-1 p-1">
                <h3 className="text-3xl font-header font-black">
                  {english ? "Work experience" : "Werkervaring"}
                </h3>
              </div>
              <div>
                <ul>
                  <li>
                    <h4 className="text-lg font-header font-black">
                      {english ? "Stocker" : "Vulploegmedewerker"} - (2022 -{" "}
                      {english ? "present" : "heden"})
                    </h4>
                    <p>Action - Gieten</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
