import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

console.log(
  "                      ,... \n",
  `MMP""MM""YMM        .d' "" \n`,
  "P'   MM   `7        dM`    \n",
  `     MM   ,6"Yb.   mMMmm   \n`,
  "     MM  8)   MM    MM     \n",
  "     MM   ,pm9MM    MM     \n",
  "     MM  8M   MM    MM  ,, \n",
  "   .JMML.`Moo9^Yo..JMML.db \n",
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
