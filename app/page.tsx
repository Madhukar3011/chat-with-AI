"use client"
import { generateTextAction } from "@/app/actions/aiActions"
import { useState } from "react"
import ReactMarkdown from "react-markdown"

const Home = () => {

  const [prompt, setPrompt] = useState<string>("") 
  const [output, setOutput] = useState<string>("") 

  const handleSendPrompt = async()=>{
    
    const response = await generateTextAction(prompt);
    setOutput(response);

  }


  return (
    <main className="flex h-screen w-full flex-col overflow-hidden bg-neutral-950 px-4 py-6">

  {/* AI Response Area */}
  <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col overflow-y-auto pb-6">

    {output && (
      <div className="w-full rounded-xl bg-neutral-900 p-6 text-neutral-100 shadow-lg">

        <h1 className="mb-5 text-xl font-semibold">
          AI Response
        </h1>

        <div className="prose prose-invert max-w-none leading-7">
          <ReactMarkdown>{output}</ReactMarkdown>
        </div>

      </div>
    )}

  </div>

  {/* Fixed Input Area */}
  <div className="mx-auto flex w-full max-w-4xl items-center gap-3 border-t border-neutral-800 bg-neutral-950 px-2 pt-4">

    <input
      className="w-full rounded-xl border border-neutral-700 bg-neutral-900 p-3 text-white outline-none transition focus:border-neutral-400"
      placeholder="Type your message here..."
      value={prompt}
      onChange={(e) => setPrompt(e.target.value)}
    />

    <button
      onClick={handleSendPrompt}
      className="rounded-xl bg-neutral-700 cursor-pointer px-6 py-3 text-white transition hover:bg-neutral-600"
    >
      Send
    </button>

  </div>

</main>
  )
}

export default Home