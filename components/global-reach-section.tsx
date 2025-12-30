import Image from "next/image"

export function GlobalReachSection() {
  const languages = [
    { name: "English", speakers: "1.5 Billion" },
    { name: "Mandarin Chinese", speakers: "1.1 Billion" },
    { name: "Hindi", speakers: "602 Million" },
    { name: "Spanish", speakers: "548 Million" },
    { name: "French", speakers: "280 Million" },
    { name: "Modern Standard Arabic", speakers: "274 Million" },
    { name: "Bengali", speakers: "272 Million" },
    { name: "Portuguese", speakers: "258 Million" },
    { name: "Russian", speakers: "258 Million" },
    { name: "Urdu", speakers: "231 Million" },
    { name: "Indonesian", speakers: "199 Million" },
    { name: "German", speakers: "135 Million" },
  ]

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full" />
            <div className="relative w-full aspect-square max-w-[600px] mx-auto">
              <Image
                src="/images/global-reach-globe.jpg"
                alt="Global Reach Globe"
                fill
                className="object-contain animate-float"
              />
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              One Video. <span className="text-blue-500">Universal Access.</span>
            </h2>
            <p className="text-zinc-400 text-xl mb-10">
              Don't leave billions of views on the table. Translate your content to reach the world's most spoken
              languages instantly.
            </p>
            <div className="grid grid-cols-2 gap-y-6 gap-x-12">
              {languages.map((lang, idx) => (
                <div
                  key={idx}
                  className="group border-l-2 border-blue-500/30 pl-4 hover:border-blue-500 transition-all"
                >
                  <div className="text-lg font-bold text-white group-hover:text-blue-400">{lang.name}</div>
                  <div className="text-sm text-zinc-500 font-medium">{lang.speakers} estimated speakers</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
