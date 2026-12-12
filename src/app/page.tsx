import { codeToTokens } from "shiki";
import { Home } from "./home";
import { Stack } from "./stack";

const source = `class Hello {
  public static void main(String[] args) {
    System.out.println("Hello, Teyru!")
  }
}`;

export default async function Page() {
  const { tokens } = await codeToTokens(source, {
    lang: "java",
    theme: "github-dark",
  });
  const code = (
    <pre
      tabIndex={0}
      className="overflow-x-auto p-5 text-[13px] leading-7 md:p-7 md:text-sm"
    >
      <code>
        {tokens.map((row, i) => (
          <span className="block" key={i}>
            <span aria-hidden className="mr-6 select-none text-zinc-500">
              {i + 1}
            </span>
            {row.map((token) => (
              <span key={token.offset} style={{ color: token.color }}>
                {token.content}
              </span>
            ))}
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
  return <Home art={<Stack />} source={source} code={code} />;
}
