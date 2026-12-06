import { Play } from "lucide-react";

export default function PlayPill({
  title,
  duration,
}: {
  title: string;
  duration: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1446e8] text-white">
        <Play className="h-4 w-4 fill-white" />
      </span>
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <p className="text-sm text-ink/50">{duration}</p>
      </div>
    </div>
  );
}
