import { Camera } from "lucide-react";

interface ImagePlaceholderProps {
  className?: string;
  label?: string;
}

export default function ImagePlaceholder({
  className = "aspect-video",
  label,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex flex-col items-center justify-center gap-2 ${className}`}
    >
      <Camera className="w-8 h-8 text-gray-400" />
      {label && <span className="text-xs text-gray-400">{label}</span>}
    </div>
  );
}
