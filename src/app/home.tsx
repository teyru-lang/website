"use client";

import { useEffect, useState, type ReactNode } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import * as Menu from "@radix-ui/react-dropdown-menu";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Globe2,
  Moon,
  Plus,
  Sun,
  Terminal,
  CodeXml,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { useTheme } from "next-themes";
import {
  LANGS,
  LANG_LABELS,
  LANG_OG_LOCALES,
  INSTALL_COMMAND,
  MESSAGES,
  storedLang,
  persistLang,
  detectLang,
  type Lang,
  type Messages,
} from "../i18n";

const repo = "https://github.com/teyru-lang/Teyru";
const text = {
  en: {
    first: "Java syntax.",
    second: "Native binaries.",
    intro:
      "Write familiar Java-style code. Teyru compiles it directly to a native executable, without a JVM or bytecode.",
    start: "Get started",
    features: "Features",
    quick: "Quick start",
    topics: "Explore Teyru",
    categories: [
      "Compiler",
      "Standard library",
      "Web & networking",
      "Data & I/O",
    ],
    run: "Run locally",
    manual: "Select and copy manually",
  },
  "zh-TW": {
    first: "Java 語法，",
    second: "原生執行檔。",
    intro:
      "用熟悉的 Java 語法撰寫程式。Teyru 直接編譯出原生執行檔，不需要 JVM，也不產生位元組碼。",
    start: "開始使用",
    features: "功能",
    quick: "快速上手",
    topics: "探索 Teyru",
    categories: ["編譯器", "標準程式庫", "網路與 Web", "資料與 I/O"],
    run: "在本機執行",
    manual: "請選取文字並手動複製",
  },
  "zh-CN": {
    first: "Java 语法，",
    second: "原生可执行文件。",
    intro:
      "用熟悉的 Java 语法编写程序。Teyru 直接编译出原生可执行文件，不需要 JVM，也不生成字节码。",
    start: "开始使用",
    features: "功能",
    quick: "快速上手",
    topics: "探索 Teyru",
    categories: ["编译器", "标准库", "网络与 Web", "数据与 I/O"],
    run: "在本地运行",
    manual: "请选中文字并手动复制",
  },
};
const groups = [
  ["Native", "Backend", "Tooling", "Gc", "Lombok", "Trace"],
  ["Stdlib", "Threads", "Zone", "Digest", "Zip"],
  ["Web", "Session", "Validation", "Upload", "Http", "WebSocket", "Sse"],
  ["Json", "Sql", "File", "Charset"],
] as const;

function Brand() {
  return (
    <a
      href="#top"
      className="flex items-center gap-2.5 text-[26px] font-semibold tracking-[-.055em]"
    >
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden>
        <rect width="40" height="40" rx="10" fill="#fa5023" />
        <path d="M7 9h28l-4 7H11zm10 10h8l-4 13h-8z" fill="white" />
      </svg>
      Teyru
    </a>
  );
}

function Controls({
  lang,
  onSelect,
}: {
  lang: Lang;
  onSelect: (l: Lang) => void;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const t = MESSAGES[lang];
  return (
    <div className="flex gap-1 items-center">
      <Menu.Root>
        <Menu.Trigger aria-label={t.langLabel} className="control px-2 gap-2">
          <Globe2 size={17} />
          <span className="text-sm">{LANG_LABELS[lang]}</span>
          <ChevronDown size={14} />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Content
            align="end"
            sideOffset={6}
            className="z-10 min-w-40 p-1.5 border rounded-xl shadow-xl bg-paper"
          >
            <Menu.RadioGroup value={lang}>
              {LANGS.map((l) => (
                <Menu.RadioItem
                  key={l}
                  lang={l}
                  value={l}
                  onSelect={() => onSelect(l)}
                  className="flex justify-between items-center p-3 cursor-pointer rounded-lg data-highlighted:bg-wash outline-none"
                >
                  {LANG_LABELS[l]}
                  <Menu.ItemIndicator>
                    <Check size={16} />
                  </Menu.ItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Content>
        </Menu.Portal>
      </Menu.Root>
      <button
        className="control w-11"
        aria-label={t.themeLabel}
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        <Moon className="dark:hidden" size={18} />
        <Sun className="hidden dark:block" size={18} />
      </button>
    </div>
  );
}

function CopyButton({ value, lang }: { value: string; lang: Lang }) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2300);
    return () => clearTimeout(timer);
  }, [status]);
  const t = MESSAGES[lang];
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(t.copied);
    } catch {
      setStatus(text[lang].manual);
    }
  }
  return (
    <button
      type="button"
      className="control w-11 shrink-0 relative"
      aria-label={t.copy}
      onClick={copy}
    >
      {status === t.copied ? <Check size={17} /> : <Copy size={16} />}
      <span
        role="status"
        className="absolute bottom-full right-0 bg-ink text-paper text-xs rounded px-2 py-1 whitespace-nowrap empty:hidden"
      >
        {status}
      </span>
    </button>
  );
}

function Command({ lang, value }: { lang: Lang; value: string }) {
  return (
    <div className="flex items-center border rounded-xl bg-paper p-1.5 pl-4 gap-3">
      <span aria-hidden className="text-accent font-mono">
        $
      </span>
      <code className="flex-1 text-[13px] py-2 break-all select-all">
        {value}
      </code>
      <CopyButton value={value} lang={lang} />
    </div>
  );
}

function Explorer({ lang }: { lang: Lang }) {
  const t: Messages = MESSAGES[lang],
    w = text[lang];
  const [active, setActive] = useState(0);
  return (
    <section
      id="features"
      className="wrap py-16 md:py-24 grid md:grid-cols-[2fr_3fr] gap-7"
    >
      <div>
        <h2>{w.topics}</h2>
        <div className="mt-6 flex flex-wrap gap-2 md:flex-col md:items-start">
          {w.categories.map((name, i) => (
            <button
              key={name}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className="px-4 rounded-lg min-h-11 text-muted hover:bg-wash aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <Accordion.Root key={active} type="multiple" className="border-t">
        {groups[active]?.map((key) => (
          <Accordion.Item key={key} value={key} className="border-b">
            <Accordion.Header>
              <Accordion.Trigger className="group py-5 flex justify-between w-full items-center text-left text-lg font-medium hover:text-accent">
                {t[`fact${key}Label`]}
                <Plus size={18} className="group-data-[state=open]:rotate-45" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="text-muted pb-6 leading-relaxed [overflow-wrap:anywhere]">
              {t[`fact${key}Text`].split("`").map((s, i) =>
                i % 2 ? (
                  <code className="text-sm text-ink" key={i}>
                    {s}
                  </code>
                ) : (
                  s
                ),
              )}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}

export function Home({
  art,
  code,
  source,
}: {
  art: ReactNode;
  code: ReactNode;
  source: string;
}) {
  const [lang, setLang] = useState<Lang>("en");
  const t = MESSAGES[lang],
    w = text[lang],
    docs = `https://docs.teyru.dev${lang === "zh-TW" ? "" : "/" + lang}/docs`;
  useEffect(() => setLang(storedLang() ?? detectLang(navigator.languages)), []);
  useEffect(() => {
    document.documentElement.lang = lang;
    for (const el of document.querySelectorAll<HTMLMetaElement>(
      'meta[name="description"],meta[property="og:description"]',
    ))
      el.content = t.description;
    document
      .querySelector<HTMLMetaElement>('meta[property="og:locale"]')
      ?.setAttribute("content", LANG_OG_LOCALES[lang]);
  }, [lang, t]);
  const links = (
    <>
      <a href={docs} hrefLang={lang}>
        {t.footerDocs}
      </a>
      <a href="#features">{w.features}</a>
      <a className="inline-flex gap-1 items-center" href={repo}>
        GitHub
        <ArrowUpRight size={14} />
      </a>
    </>
  );
  return (
    <div id="top">
      <title>{`Teyru — ${w.first}${lang === "en" ? " " : ""}${w.second}`}</title>
      <header className="border-b">
        <div className="wrap flex items-center justify-between h-19">
          <Brand />
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium border-r pr-7">
              {links}
            </nav>
            <Controls
              lang={lang}
              onSelect={(l) => {
                setLang(l);
                persistLang(l);
              }}
            />
          </div>
        </div>
      </header>
      <main>
        <section className="wrap grid items-center lg:grid-cols-[1.08fr_1fr] pt-14 pb-6 lg:py-12">
          <div className="relative z-1">
            <a
              href={repo + "/releases"}
              className="inline-flex gap-2 items-center font-mono text-xs tracking-wide border rounded-full pl-3 pr-2 py-1.5 bg-panel"
            >
              <span className="size-2 rounded-full bg-orange-500" />
              Teyru v0.6.2
              <ArrowUpRight size={14} />
            </a>
            <h1 className="mt-7 font-semibold">
              {w.first}
              <br />
              <span className="text-accent">{w.second}</span>
            </h1>
            <p className="mt-6 text-muted text-lg md:text-xl leading-relaxed max-w-[470px] text-pretty">
              {w.intro}
            </p>
            <div className="flex gap-3 flex-wrap mt-8">
              <a href="#install" className="action bg-ink text-paper">
                {w.start}
                <ArrowRight size={18} />
              </a>
              <a className="action border bg-panel" href={repo}>
                <SiGithub size={19} />
                GitHub
              </a>
            </div>
          </div>
          <div className="blueprint mx-auto w-full max-w-[520px] mt-6 lg:mt-0">
            {art}
          </div>
        </section>
        <section id="install" className="border-y bg-wash">
          <div className="wrap grid lg:grid-cols-2 items-center gap-10 lg:gap-16 py-14 md:py-20">
            <div className="min-w-0">
              <p className="eyebrow">
                <Terminal size={16} />
                {w.quick}
              </p>
              <h2 className="mt-3">{t.installLabel}</h2>
              <p className="my-5 text-muted">{t.requiresNote}</p>
              <Command value={INSTALL_COMMAND} lang={lang} />
              <p className="mt-6 mb-3 text-sm font-medium">{w.run}</p>
              <Command value="teyru run hello.teyru" lang={lang} />
              <a
                className="inline-flex items-center gap-2 mt-5 text-sm font-medium hover:text-accent"
                href={docs}
                hrefLang={lang}
              >
                {t.docsCta}
                <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="min-w-0">
              <div className="rounded-2xl bg-[#1b1c20] shadow-xl shadow-black/10 text-zinc-200 font-mono text-sm">
                <div className="flex justify-between items-center border-b border-white/10 pl-5 pr-2 py-1">
                  <span className="inline-flex items-center gap-3">
                    <CodeXml size={17} className="text-orange-400" />
                    hello.teyru
                  </span>
                  <CopyButton value={source} lang={lang} />
                </div>
                {code}
                <div className="border-t border-white/10 flex items-center gap-3 py-4 px-5">
                  <Terminal size={16} className="text-zinc-400" />
                  Hello, Teyru!
                </div>
              </div>
            </div>
          </div>
        </section>
        <Explorer lang={lang} />
      </main>
      <footer className="border-t">
        <div className="wrap flex flex-wrap items-center justify-between py-9 gap-6">
          <Brand />
          <nav className="flex gap-6 text-sm">{links}</nav>
        </div>
      </footer>
    </div>
  );
}
