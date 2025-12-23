export const BackgroundLayers = () => {
  return (
    <>
      {/* 1) БАЗА - Base background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[#05070b]"
      />

      {/* 2) СВЕТОВЫЕ ПЯТНА + МЯГКИЙ ГРАДИЕНТ - Light spots and soft gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(900px 520px at 22% 35%, rgba(255,255,255,0.10) 0%, transparent 60%), radial-gradient(700px 520px at 70% 35%, rgba(255,255,255,0.12) 0%, transparent 62%), radial-gradient(1200px 900px at 50% 100%, rgba(255,255,255,0.06) 0%, transparent 65%), linear-gradient(180deg, #070a10 0%, #05070b 55%, #05070b 100%)",
        }}
      />

      {/* 3) ВИНЬЕТКА - Vignette (dark edges) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(1200px 800px at 50% 45%, transparent 40%, rgba(0,0,0,0.75) 78%, rgba(0,0,0,0.95) 100%)",
        }}
      />
    </>
  )
}


