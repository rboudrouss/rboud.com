export interface Talk {
  title: string;
  /** "paper" for a talk with a written paper, "talk" otherwise. */
  kind: "paper" | "talk";
  /** Not given yet: shown with an "upcoming" badge. */
  upcoming?: boolean;
  event: { en: string; fr: string };
  period: { en: string; fr: string };
  links: { label: string; href: string }[];
  description: { en: string; fr: string };
}

// Newest first. Only list a talk once it is confirmed (no pending CfP).
export const talks: Talk[] = [
  {
    title: "ocaml-emcc: your OCaml and its C, in WebAssembly",
    kind: "talk",
    upcoming: true,
    event: {
      en: "OUPS (OCaml Users in PariS) · Paris",
      fr: "OUPS (OCaml Users in PariS) · Paris",
    },
    period: { en: "2 Dec. 2026", fr: "2 déc. 2026" },
    links: [
      { label: "ocaml-emcc", href: "https://github.com/rboudrouss/ocaml-emcc" },
      { label: "c_of_ocaml", href: "https://github.com/rboudrouss/C_of_ocaml" },
    ],
    description: {
      en: "js_of_ocaml and wasm_of_ocaml compile OCaml but leave its C stubs behind. ocaml-emcc compiles an OCaml program together with its C stubs and C libraries into one WebAssembly module, for Node.js, browsers and WASI. The talk follows it problem by problem, from the hand-made MOPSA port to c_of_ocaml, a js_of_ocaml back-end that emits C so that every C stub keeps working, and that is now ocaml-emcc's default mode. With live demos of Rocq and MOPSA in the browser.",
      fr: "js_of_ocaml et wasm_of_ocaml compilent l'OCaml mais laissent ses stubs C derrière. ocaml-emcc compile un programme OCaml avec ses stubs et ses bibliothèques C en un seul module WebAssembly, pour Node.js, les navigateurs et WASI. L'exposé le suit problème par problème, du portage de MOPSA fait à la main jusqu'à c_of_ocaml, un back-end de js_of_ocaml qui produit du C pour que tous les stubs C continuent de marcher, et qui est maintenant le mode par défaut d'ocaml-emcc. Avec des démos de Rocq et de MOPSA dans le navigateur.",
    },
  },
  {
    title: "Compiling FFI-heavy OCaml to WebAssembly: An Experience Report on MOPSA",
    kind: "paper",
    event: {
      en: "OCaml Workshop 2026 (FPW 2026) · Paris",
      fr: "OCaml Workshop 2026 (FPW 2026) · Paris",
    },
    period: { en: "24 Aug. 2026", fr: "24 août 2026" },
    links: [
      {
        label: "Paper",
        href: "https://github.com/rboudrouss/articles/blob/main/Ocaml-Workshop-2026/paper/ocaml-work-2026.pdf",
      },
      {
        label: "Slides",
        href: "https://github.com/rboudrouss/articles/blob/main/Ocaml-Workshop-2026/slides/slides.pdf",
      },
      { label: "Workshop", href: "https://ocaml.org/ocaml-workshop-2026" },
    ],
    description: {
      en: "Talk and paper on porting MOPSA, an OCaml analyzer built on a large native stack (LLVM/Clang, GMP, MPFR, Apron, CamlIDL bindings), to the browser. Instead of translating the OCaml code like the existing web backends do, the bytecode runtime and the whole dependency stack are compiled to WebAssembly with Emscripten, and the unmodified bytecode is interpreted on top, so no FFI stub has to be rewritten.",
      fr: "Présentation et article sur le portage de MOPSA, analyseur OCaml reposant sur une large pile native (LLVM/Clang, GMP, MPFR, Apron, bindings CamlIDL), vers le navigateur. Plutôt que de traduire le code OCaml comme le font les backends web existants, le runtime bytecode et toute la pile de dépendances sont compilés en WebAssembly avec Emscripten, et le bytecode non modifié est interprété par-dessus, ce qui évite de réécrire les stubs FFI.",
    },
  },
];
