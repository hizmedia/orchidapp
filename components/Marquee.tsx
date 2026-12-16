const WORDS = ["Calm", "Precise", "Trustworthy", "Plain English", "Accountable", "Built for crime"];

function Row() {
  return (
    <div className="flex flex-shrink-0 items-center">
      {WORDS.map((word) => (
        <span key={word} className="flex items-center">
          <span className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {word}
          </span>
          <span className="mx-6 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gold sm:mx-8" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-border bg-secondary py-6">
      <div className="marquee-track gap-0">
        <Row />
        <Row />
      </div>
    </div>
  );
}
