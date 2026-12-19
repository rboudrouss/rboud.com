export interface Talk {
  title: string;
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
    upcoming: true,
    event: {
      en: "OUPS (OCaml Users in PariS) · Paris",
      fr: "OUPS (OCaml Users in PariS) · Paris",
    },
    period: { en: "Postponed, date TBA", fr: "Reporté, date à venir" },
    links: [
      { label: "ocaml-emcc", href: "https://github.com/rboudrouss/ocaml-emcc" },
      { label: "c_of_ocaml", href: "https://github.com/rboudrouss/C_of_ocaml" },
    ],
    description: {
      en: "How ocaml-emcc compiles an OCaml program together with its C stubs and C libraries into a single WebAssembly module, using c_of_ocaml, a fork of js_of_ocaml that emits C.",
      fr: "Comment ocaml-emcc compile un programme OCaml avec ses stubs et ses bibliothèques C en un seul module WebAssembly, grâce à c_of_ocaml, un fork de js_of_ocaml qui produit du C.",
    },
  },
  {
    title: "Compiling FFI-heavy OCaml to WebAssembly: An Experience Report on MOPSA",
    event: {
      en: "OCaml Workshop 2026 (FPW 2026) · Paris",
      fr: "OCaml Workshop 2026 (FPW 2026) · Paris",
    },
    period: { en: "24 Aug. 2026", fr: "24 août 2026" },
    links: [
      {
        label: "Extended abstract",
        href: "https://github.com/rboudrouss/articles/blob/main/Ocaml-Workshop-2026/paper/ocaml-work-2026.pdf",
      },
      {
        label: "Slides",
        href: "https://github.com/rboudrouss/articles/blob/main/Ocaml-Workshop-2026/slides/slides.pdf",
      },
      { label: "Workshop", href: "https://ocaml.org/ocaml-workshop-2026" },
    ],
    description: {
      en: "Talk on porting MOPSA, an OCaml analyzer built on a large native stack (LLVM/Clang, GMP, MPFR, Apron, CamlIDL bindings), to the browser. Instead of translating the OCaml code like the existing web backends do, the bytecode runtime and the whole dependency stack are compiled to WebAssembly with Emscripten, and the unmodified bytecode is interpreted on top, so no FFI stub has to be rewritten.",
      fr: "Présentation sur le portage de MOPSA, analyseur OCaml reposant sur une large pile native (LLVM/Clang, GMP, MPFR, Apron, bindings CamlIDL), vers le navigateur. Plutôt que de traduire le code OCaml comme le font les backends web existants, le runtime bytecode et toute la pile de dépendances sont compilés en WebAssembly avec Emscripten, et le bytecode non modifié est interprété par-dessus, ce qui évite de réécrire les stubs FFI.",
    },
  },
];
