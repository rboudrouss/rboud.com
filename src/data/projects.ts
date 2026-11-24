export interface Project {
  name: string;
  links: { label: string; href: string }[];
  description: { en: string; fr: string };
  tags: string[];
}

export const projects: Project[] = [
  {
    name: "Reactant",
    links: [
      { label: "GitHub", href: "https://github.com/rboudrouss/reactant-analyzer" },
      { label: "npm", href: "https://www.npmjs.com/package/reactant-analyzer" },
      { label: "Site", href: "https://reactant.rboud.com/" },
    ],
    description: {
      en: "Static analyzer for React hook bugs, based on abstract interpretation and whole-program analysis. It is designed to be sound: it would rather warn too much than miss a bug, and false positives are the accepted price. It is tested against React itself as an oracle for missed bugs. Catches what linters miss: infinite render loops, stale closures, cross-component cycles. Shipped as a Rust CLI, a WebAssembly npm package and a GitHub Action.",
      fr: "Analyseur statique de bugs de hooks React, fondé sur l'interprétation abstraite et une analyse globale du programme. Il est conçu pour être sound : mieux vaut trop d'alertes qu'un bug raté, et les faux positifs sont le prix assumé. Il est testé en prenant React lui-même comme oracle des bugs ratés. Détecte ce que les linters ne voient pas : boucles de rendu infinies, closures obsolètes, cycles entre composants. Distribué comme CLI Rust, paquet npm WebAssembly et action GitHub.",
    },
    tags: ["Rust", "Static Analysis", "Abstract Interpretation", "WebAssembly", "React"],
  },
  {
    name: "rocq-web",
    links: [
      { label: "GitHub", href: "https://github.com/rboudrouss/rocq-web" },
      { label: "Live", href: "https://rocq.rboud.com/" },
    ],
    description: {
      en: "The Rocq prover and its language server coq-lsp compiled to WebAssembly, running entirely in the browser with no server. A full IDE with goals, step-by-step checking, multi-file projects and 57 libraries loaded on demand (MathComp, Iris, Equations...).",
      fr: "L'assistant de preuve Rocq et son serveur de langage coq-lsp compilés en WebAssembly, exécutés entièrement dans le navigateur sans serveur. Un IDE complet avec buts, vérification pas à pas, projets multi-fichiers et 57 bibliothèques chargées à la demande (MathComp, Iris, Equations...).",
    },
    tags: ["OCaml", "Rocq", "WebAssembly", "TypeScript", "React"],
  },
  {
    name: "ocaml-emcc",
    links: [
      { label: "GitHub", href: "https://github.com/rboudrouss/ocaml-emcc" },
    ],
    description: {
      en: "Compiles OCaml programs together with their C stubs to WebAssembly, for Node, browsers and WASI. Unlike js_of_ocaml, no C stub needs a JavaScript rewrite, so FFI-heavy libraries (zarith, apron, sqlite3...) work as is.",
      fr: "Compile des programmes OCaml avec leurs stubs C en WebAssembly, pour Node, les navigateurs et WASI. Contrairement à js_of_ocaml, aucun stub C n'est à réécrire en JavaScript : les bibliothèques riches en FFI (zarith, apron, sqlite3...) fonctionnent telles quelles.",
    },
    tags: ["OCaml", "C", "WebAssembly", "Emscripten", "WASI"],
  },
  {
    name: "c_of_ocaml",
    links: [
      { label: "GitHub", href: "https://github.com/rboudrouss/C_of_ocaml" },
    ],
    description: {
      en: "Compiler from OCaml bytecode to C, forked from js_of_ocaml. Paired with ocaml-emcc, programs run as compiled WebAssembly, about as fast as wasm_of_ocaml, instead of being interpreted by ocamlrun.",
      fr: "Compilateur du bytecode OCaml vers C, fork de js_of_ocaml. Avec ocaml-emcc, les programmes s'exécutent en WebAssembly compilé, à peu près aussi vite qu'avec wasm_of_ocaml, au lieu d'être interprétés par ocamlrun.",
    },
    tags: ["OCaml", "C", "Compilers", "WebAssembly"],
  },
  {
    name: "mopsa-emcc",
    links: [
      { label: "GitHub", href: "https://github.com/rboudrouss/mopsa-emcc" },
      { label: "Live", href: "https://mopsa.rboud.com/" },
    ],
    description: {
      en: "An unofficial WebAssembly build of the MOPSA static analyzer for C and Python (OCaml/C/C++), with its Clang frontend, Apron, GMP and MPFR, where the 655 CamlIDL-generated stubs run unmodified. The analysis runs entirely in the browser, and the build is redone weekly from MOPSA's main branch.",
      fr: "Un build WebAssembly non officiel de l'analyseur statique MOPSA pour C et Python (OCaml/C/C++), avec son frontend Clang, Apron, GMP et MPFR, où les 655 stubs générés par CamlIDL tournent sans modification. L'analyse s'exécute entièrement dans le navigateur, et le build est refait chaque semaine depuis la branche main de MOPSA.",
    },
    tags: ["OCaml", "C/C++", "WebAssembly", "Clang", "Emscripten"],
  },
  {
    name: "Glyph",
    links: [
      { label: "GitHub", href: "https://github.com/PlaySorbonne/glyph" },
      { label: "Live", href: "https://glyph.playsorbonne.fr" },
    ],
    description: {
      en: "Web app for a real-world treasure hunt built in collaboration with multiple Sorbonne University departments. Helps new students discover the campus through an interactive quest experience.",
      fr: "Application web pour un jeu de piste grandeur nature, développée en collaboration avec plusieurs services de Sorbonne Université. Permet aux nouveaux étudiants de découvrir le campus à travers des quêtes interactives.",
    },
    tags: ["TypeScript", "Next.js", "PostgreSQL"],
  },
  {
    name: "Play Sorbonne, site vitrine",
    links: [
      { label: "GitHub", href: "https://github.com/PlaySorbonne/psu_site" },
      { label: "Site", href: "https://playsorbonne.fr/" },
    ],
    description: {
      en: "Showcase website for the Play Sorbonne University student association. 9,000+ unique visitors in 2025, with on-page SEO and analytics.",
      fr: "Site vitrine de l'association étudiante Play Sorbonne Université. 9 000+ visiteurs uniques en 2025, avec SEO on-page et analytics.",
    },
    tags: ["Astro"],
  },
];
