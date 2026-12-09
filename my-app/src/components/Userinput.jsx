import { useState, useEffect } from 'react'

export const Userinput = () => {
  const [name, setName] = useState("")

  useEffect(() => {
    console.log("changing", name)
  }, [name])

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-zinc-300">
        Quick Greeting
      </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name..."
        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-600"
      />
      <p className="text-sm text-zinc-400">
        Welcome{" "}
        <span className="font-semibold text-white">
          {name || "Guest"}
        </span>
      </p>
    </div>
  )
}

export default Userinput