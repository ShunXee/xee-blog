import Button from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { Github, Mail } from "lucide-react";
import { WeChatDialog } from "@/components/contact/wechat-dialog";

export function Hero() {

  const techStack = [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Markdown",
    "SSG",
  ];

  return (
    <div>
      <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
        Hi, I’m Xee.
        <span className="block text-zinc-300">
          I write about frontend engineering, React, and the process of building
          on the web.
        </span>
      </h1>

      <p className="mt-12 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
        This blog is both a writing space and a long-term project where I refine
        structure, design, and implementation choices.
      </p>
      <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-sm text-zinc-400">
        <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
        Frontend Engineer · Builder · Designer
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button asChild>
          <a
            href="https://github.com/ShunXee"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2"
          >
            <Github size={16} />
            GitHub
          </a>
        </Button>

        <Button
          asChild
          className="bg-transparent text-zinc-300 hover:bg-zinc-900/80"
        >
          <a href="mailto:shunxee@foxmail.com" className="flex items-center gap-2">
            <Mail size={16} />
            Email
          </a>
        </Button>

        <WeChatDialog />
      </div>

      <div className="mt-10">
        <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
          Stack
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          {techStack.map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </div>
      </div>
    </div>
  );
}