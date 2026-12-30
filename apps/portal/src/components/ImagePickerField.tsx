import { useRef, useState, type ChangeEvent } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";

const assetModules = import.meta.glob<string>(
  "../assets/school/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);

const PRESET_LABELS: Record<string, string> = {
  "hero-students.jpg": "Campus Walk (Hero)",
  "news-cultural-nigeria.jpg": "Cultural Heritage Day",
  "news-sports.jpg": "Sports & Track",
  "news-robotics.jpg": "Robotics & STEM",
  "division-secondary.jpg": "Science Laboratory",
  "division-creche.jpg": "Creche & Early Years",
  "classroom-kenya.jpg": "Nursery Classroom",
  "classroom-accra.jpg": "Primary Classroom",
  "campus-building.jpg": "Campus Building",
  "head-of-school.jpg": "Head of School Portrait",
  "staff-01-female.jpg": "Female Staff Portrait",
  "staff-02-male.jpg": "Male Staff Portrait",
};

export const PRESET_SCHOOL_IMAGES = Object.entries(assetModules)
  .map(([path, src]) => {
    const fileName = path.split("/").pop() ?? path;
    return {
      label: PRESET_LABELS[fileName] ?? fileName,
      src,
    };
  })
  .sort((a, b) => a.label.localeCompare(b.label));

interface ImagePickerFieldProps {
  label?: string;
  value?: string;
  onChange: (nextValue: string) => void;
  aspectClass?: string;
}

function compressImageToDataUrl(
  file: File,
  maxWidth = 1000,
  quality = 0.78,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / (img.width || maxWidth));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function ImagePickerField({
  label = "Photo",
  value = "",
  onChange,
  aspectClass = "h-24 w-32",
}: ImagePickerFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const matchedPreset = PRESET_SCHOOL_IMAGES.find((p) => p.src === value);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    setError("");
    setUploading(true);
    try {
      const compressed = await compressImageToDataUrl(file);
      onChange(compressed);
    } catch {
      setError("Failed to process image. Try a smaller file.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-slate-700">{label}</span>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-red-600"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div
          className={`flex flex-none items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100 ${aspectClass}`}
        >
          {value ? (
            <img
              src={value}
              alt="Selected preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-1 text-[10px] text-slate-400">
              <ImageIcon size={16} />
              <span>No image</span>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="btn btn-primary px-3 py-1.5 text-[11px] disabled:opacity-60"
            >
              <Upload size={13} />
              {uploading ? "Processing..." : "Upload Photo"}
            </button>

            <select
              value={matchedPreset ? matchedPreset.src : ""}
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] text-slate-700 outline-none focus:border-brand"
            >
              <option value="">Select preset photo...</option>
              {PRESET_SCHOOL_IMAGES.map((preset) => (
                <option key={preset.label} value={preset.src}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            value={value.startsWith("data:") ? "" : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              value.startsWith("data:")
                ? "Uploaded custom photo (or paste an external URL to replace)"
                : "Or paste image URL (https://...)"
            }
            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] outline-none focus:border-brand"
          />

          {error && <p className="text-[11px] text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}