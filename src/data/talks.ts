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
    title: "What heavy wasm apps need from browsers",
    upcoming: true,
    event: {
      en: "FOSDEM 2027 · Browser and web platform devroom · Brussels",
      fr: "FOSDEM 2027 · Devroom Browser and web platform · Bruxelles",
    },
    period: { en: "30 Jan. 2027", fr: "30 janv. 2027" },
    links: [
      {
        label: "Talk",
        href: "https://fosdem.org/2027/schedule/event/fosdem-2027-12746-what-heavy-wasm-apps-need-from-browsers/",
      },
      { label: "rocq-web", href: "https://rocq.rboud.com" },
      { label: "mopsa-emcc", href: "https://mopsa.rboud.com" },
    ],
    description: {
      en: "Running the Rocq proof assistant and the MOPSA analyzer entirely in the browser, as static sites, with ocaml-emcc. What got in the way: OCaml's deep recursion against V8's small default stack, gigabytes of memory without Memory64 or JSPI everywhere, SharedArrayBuffer and cross-origin isolation on a static host to interrupt a computation, an interpreter stuck in V8's baseline tier, and shipping 36 MB of wasm plus hundreds of MB of libraries. The workarounds and what each costs.",
      fr: "Faire tourner l'assistant de preuve Rocq et l'analyseur MOPSA entièrement dans le navigateur, en sites statiques, avec ocaml-emcc. Ce qui a coincé : la récursion profonde d'OCaml face à la petite pile par défaut de V8, des gigaoctets de mémoire sans Memory64 ni JSPI partout, SharedArrayBuffer et l'isolation cross-origin sur un hébergement statique pour interrompre un calcul, un interpréteur bloqué dans le tier baseline de V8, et livrer 36 Mo de wasm plus des centaines de Mo de bibliothèques. Les contournements, et ce que chacun coûte.",
    },
  },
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
