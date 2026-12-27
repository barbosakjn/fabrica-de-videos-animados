import { continueRender, delayRender, staticFile } from "remotion";

const handle = delayRender("Carregando fontes serifadas do Modo 4");
const faces = [
  new FontFace("Cinzel", `url(${staticFile("fonts/Cinzel.ttf")})`, { weight: "400 900" }),
  new FontFace("Cormorant Garamond", `url(${staticFile("fonts/CormorantGaramond.ttf")})`, { weight: "300 700" }),
  new FontFace("Cormorant Garamond", `url(${staticFile("fonts/CormorantGaramond-Italic.ttf")})`, { weight: "300 700", style: "italic" }),
  new FontFace("EB Garamond", `url(${staticFile("fonts/EBGaramond.ttf")})`, { weight: "400 800" }),
  new FontFace("EB Garamond", `url(${staticFile("fonts/EBGaramond-Italic.ttf")})`, { weight: "400 800", style: "italic" }),
];
Promise.all(faces.map((f) => f.load()))
  .then((loaded) => {
    loaded.forEach((f) => (document.fonts as unknown as { add: (f: FontFace) => void }).add(f));
    continueRender(handle);
  })
  .catch((err) => {
    console.error(err);
    continueRender(handle);
  });

export const CINZEL = "'Cinzel', 'Cormorant Garamond', serif";
export const CORMORANT = "'Cormorant Garamond', 'EB Garamond', serif";
export const GARAMOND = "'EB Garamond', 'Cormorant Garamond', serif";
