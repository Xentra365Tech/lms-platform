import { Users } from "lucide-react";

interface Child {
  id: string;
  name: string;
  classLabel: string;
  admissionId: string;
  balanceLabel: string;
  avgLabel: string;
}

export const CHILDREN_LIST: Child[] = [
  {
    id: "samuel",
    name: "Samuel Adebayo",
    classLabel: "SSS 2A",
    admissionId: "MIS/2024/0142",
    balanceLabel: "₦185,000 Due",
    avgLabel: "88.4% Avg",
  },
  {
    id: "grace",
    name: "Grace Adebayo",
    classLabel: "JSS 1A",
    admissionId: "MIS/2026/0088",
    balanceLabel: "₦0 Cleared",
    avgLabel: "91.2% Avg",
  },
];

interface ChildSwitcherProps {
  selectedId: string;
  onSelect: (id: string) => void;
  showMultiOption?: boolean;
  onToggleMultiOption?: () => void;
  hasMultipleChildren?: boolean;
}

export default function ChildSwitcher({
  selectedId,
  onSelect,
  showMultiOption = false,
  onToggleMultiOption,
  hasMultipleChildren = CHILDREN_LIST.length > 1,
}: ChildSwitcherProps) {
  const active = CHILDREN_LIST.find((child) => child.id === selectedId) ?? CHILDREN_LIST[0];

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs shadow-2xs">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-bold uppercase text-brand">
          CHILD
        </span>
        <b className="text-ink">{active.name}</b>
        <span className="text-slate-400">
          • {active.classLabel} • {active.admissionId}
        </span>

        {hasMultipleChildren && showMultiOption && (
          <div className="ml-1 flex flex-wrap gap-1.5">
            {CHILDREN_LIST.map((child) => (
              <button
                key={child.id}
                type="button"
                onClick={() => onSelect(child.id)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                  child.id === active.id
                    ? "bg-brand text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {child.name.split(" ")[0]} ({child.classLabel})
              </button>
            ))}
          </div>
        )}
      </div>

      {hasMultipleChildren && onToggleMultiOption && (
        <button
          type="button"
          onClick={onToggleMultiOption}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand hover:underline"
        >
          <Users size={13} />
          {showMultiOption ? "Single-child view" : "Have another child?"}
        </button>
      )}
    </div>
  );
}
