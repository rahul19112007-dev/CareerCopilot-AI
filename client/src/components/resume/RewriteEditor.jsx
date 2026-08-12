import { Copy, Download, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function RewriteEditor({
  value,
  onChange,
}) {

  const [copied, setCopied] = useState(false);

  const copyText = async () => {

    try {

      await navigator.clipboard.writeText(value);

      setCopied(true);

      setTimeout(() => {

        setCopied(false);

      }, 2000);

    } catch {

      alert("Failed to copy.");

    }

  };

  function downloadResume() {

    const blob = new Blob(
      [value],
      {
        type: "text/markdown;charset=utf-8",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "CareerCopilot_Rewritten_Resume.md";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

  }

  function downloadTxt() {

    const blob = new Blob(
      [value],
      {
        type: "text/plain;charset=utf-8",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "CareerCopilot_Rewritten_Resume.txt";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

  }

  return (

    <div className="space-y-6">

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6">

        <div className="flex items-center gap-3 mb-2">

          <CheckCircle2
            className="text-green-600"
            size={24}
          />

          <h2 className="text-2xl font-bold">

            AI Rewritten Resume

          </h2>

        </div>

        <p className="text-slate-500">

          Review the AI-generated resume below.
          You can edit it before downloading.

        </p>

      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6">

        <textarea

          value={value}

          onChange={(e)=>onChange(e.target.value)}

          className="
          w-full
          h-[650px]
          rounded-xl
          border
          border-slate-300
          dark:border-slate-700
          bg-slate-50
          dark:bg-slate-950
          p-5
          resize-none
          outline-none
          font-mono
          text-sm
          leading-7
          "

        />

      </div>

      <div className="flex flex-wrap gap-4">

        <button

          onClick={copyText}

          className="
          px-5
          py-3
          rounded-xl
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          flex
          items-center
          gap-2
          "

        >

          <Copy size={18}/>

          {copied ? "Copied!" : "Copy"}

        </button>

        <button

          onClick={downloadResume}

          className="
          px-5
          py-3
          rounded-xl
          border
          border-slate-300
          dark:border-slate-700
          flex
          items-center
          gap-2
          "

        >

          <Download size={18}/>

          Download (.md)

        </button>

        <button

          onClick={downloadTxt}

          className="
          px-5
          py-3
          rounded-xl
          border
          border-slate-300
          dark:border-slate-700
          flex
          items-center
          gap-2
          "

        >

          <Download size={18}/>

          Download (.txt)

        </button>

      </div>

    </div>

  );

}