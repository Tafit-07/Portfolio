import "./App.css";
import MainRouter from "./routes/MainRouter";
import { createContext, useContext, useEffect, useState } from "react";

export const IconsContext = createContext(null);
export const SkillsContext = createContext(null);
export const ProjectsContext = createContext(null);
export const LangContext = createContext(null);

export default function App() {
  const [language, setLang] = useState("en");
  const [icons] = useState({
    react: { icon: "󰜈", color: "ter-blue", name: "React" },
    svelte: { icon: "", color: "ter-red", name: "Svelte" },
    typescript: { icon: "", color: "ter-cyan", name: "TypeScript" },
    javascript: { icon: "", color: "ter-yellow", name: "JavaScript" },
    css: { icon: "", color: "ter-cyan", name: "CSS" },
    html: { icon: "", color: "ter-red", name: "HTML" },
    tailwind: { icon: "󱏿", color: "ter-cyan", name: "TailwindCSS" },
    bootstrap: { icon: "", color: "ter-purple", name: "Bootstrap" },
    vim: { icon: "", color: "ter-green", name: "Vim" },
    git: { icon: "󰊢", color: "ter-red", name: "Git" },
    linkedin: { icon: "󰌻", color: "ter-blue", name: "LinkedIn" },
    github: { icon: "󰊤", color: "ter-white", name: "GitHub" },
    mail: { icon: "󰇮", color: "ter-white", name: "E-mail" },
    figma: { icon: "", color: "ter-purple", name: "Figma" },
  });

  const [skillList] = useState([
    "html",
    "react",
    "svelte",
    "javascript",
    "typescript",
    "css",
    "tailwind",
    "bootstrap",
    "git",
    "vim",
    "figma",
  ]);

  const [projectList] = useState([
    {
      title: { nl: "Periodiek Systeem", en: "Periotic Table" },
      link: "https://github.com/Tafit-07/kd-k1315-eindproject",
      img: [
        {
          img: "./svelte_project.png",
          alt: { nl: "Lorem Picsum", en: "lorem picsum" },
        },
      ],
      type: ["svelte", "javascript", "tailwind"],
      text: {
        nl: `Ik heb een interactieve webapp over het periodiek systeem gemaakt. Gebruikers kunnen van elk element een afbeelding bekijken en het element verkennen in een interactief 3D-model.`,
        en: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto sapiente,
            quam quo exercitationem, culpa blanditiis, animi consequatur
            at vel ratione ipsum facere quibusdam et!`,
      },
    },
    {
      title: { nl: "lorem ipsum 2 nl", en: "lorem ipsum 2 en" },
      link: "#",
      img: [
        {
          img: "https://picsum.photos/600/400",
          alt: { nl: "Lorem Picsum", en: "lorem picsum" },
        },
        {
          img: "https://picsum.photos/500/300",
          alt: { nl: "Lorem Picsum", en: "lorem picsum" },
        },
      ],
      type: ["html", "javascript", "css"],
      text: {
        nl: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto sapiente,
       quam quo exercitationem, culpa blanditiis, animi consequatur
           at vel ratione ipsum facere quibusdam et!`,
        en: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto sapiente,
            quam quo exercitationem, culpa blanditiis, animi consequatur
            at vel ratione ipsum facere quibusdam et!`,
      },
    },
    {
      title: { nl: "lorem ipsum 3 nl", en: "lorem ipsum 3 en" },
      link: "https://github.com/tafit-07",
      img: [
        {
          img: "https://picsum.photos/1600/900",
          alt: { nl: "Lorem Picsum", en: "lorem picsum" },
        },
      ],
      type: ["html", "javascript", "tailwind"],
      text: {
        nl: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto sapiente,
       quam quo exercitationem, culpa blanditiis, animi consequatur
           at vel ratione ipsum facere quibusdam et!`,
        en: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto sapiente,
            quam quo exercitationem, culpa blanditiis, animi consequatur
            at vel ratione ipsum facere quibusdam et!`,
      },
    },
  ]);
  useEffect(() => {
    if (
      navigator.language.toLowerCase() === "nl" ||
      navigator.language.toLowerCase() === "nl-be"
    ) {
      setLang("nl");
    }
  }, [setLang]);

  return (
    <div className="font-jetbrains">
      <LangContext value={{ is: language, set: setLang }}>
        <IconsContext value={icons}>
          <SkillsContext value={skillList}>
            <ProjectsContext value={projectList}>
              <MainRouter />
              <div className="fixed hidden top-0 left-0 z-[-2] mask-b-from-20% mask-b-to-90% bg-[url(Grid-Light.svg)] h-[150dvh] w-dvw"></div>
              <div
                id="bg"
                className="fixed top-0 left-0 z-[-3] bg-white w-dvw h-[100dvh]"
              ></div>
            </ProjectsContext>
          </SkillsContext>
        </IconsContext>
      </LangContext>
    </div>
  );
}
