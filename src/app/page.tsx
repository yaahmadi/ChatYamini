export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <h1 className="text-2xl font-bold">Yama AI Assistant</h1>
            <p className="text-sm text-white/60">
              Your intelligent daily assistant
            </p>
          </div>

          <button className="rounded-full border border-white/20 px-5 py-2 text-sm hover:bg-white hover:text-black">
            Sign in
          </button>
        </header>

        <section className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
            AI-powered personal assistant
          </div>

          <h2 className="max-w-3xl text-5xl font-bold leading-tight">
            How can I help you today?
          </h2>

          <p className="mt-5 max-w-2xl text-lg text-white/60">
            Ask questions, create content, organise your work and get help with
            your daily tasks.
          </p>

          <div className="mt-10 w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-4">
            <textarea
              className="min-h-28 w-full resize-none bg-transparent p-3 text-white outline-none placeholder:text-white/40"
              placeholder="Message Yama AI..."
            />

            <div className="flex items-center justify-between">
              <button className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70">
                Add file
              </button>

              <button className="rounded-full bg-white px-6 py-2 font-semibold text-black hover:bg-white/80">
                Send
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}