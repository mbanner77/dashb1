"use client";

import { ChangeEvent } from "react";
import { Button } from "@/components/ui/button";

export type TimeRangeOption = "7d" | "30d" | "90d" | "custom";

interface DateRangeSelectorProps {
  timeRange: TimeRangeOption;
  onChangeRange: (range: TimeRangeOption) => void;
  customStart: string;
  customEnd: string;
  onChangeCustomStart: (value: string) => void;
  onChangeCustomEnd: (value: string) => void;
}

export function DateRangeSelector({
  timeRange,
  onChangeRange,
  customStart,
  customEnd,
  onChangeCustomStart,
  onChangeCustomEnd
}: DateRangeSelectorProps): JSX.Element {
  const ranges: TimeRangeOption[] = ["7d", "30d", "90d", "custom"];

  const handleStartChange = (e: ChangeEvent<HTMLInputElement>): void => {
    onChangeCustomStart(e.target.value);
  };

  const handleEndChange = (e: ChangeEvent<HTMLInputElement>): void => {
    onChangeCustomEnd(e.target.value);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "8px"
      }}
      className="flex flex-col items-start md:items-end gap-2"
    >
      <div
        style={{
          display: "inline-flex",
          padding: "4px",
          borderRadius: "9999px",
          backgroundColor: "#18181b",
          border: "1px solid #27272a"
        }}
        className="inline-flex rounded-full bg-zinc-900/70 border border-zinc-800/80 p-1"
      >
        {ranges.map((range) => (
          <button
            key={range}
            onClick={() => onChangeRange(range)}
            style={{
              padding: "6px 12px",
              borderRadius: "9999px",
              fontSize: "12px",
              border: "none",
              cursor: "pointer",
              backgroundColor:
                timeRange === range ? "#3b82f6" : "transparent",
              color: timeRange === range ? "#ffffff" : "#e4e4e7"
            }}
            className={`px-3 py-1.5 text-xs md:text-sm rounded-full transition-colors ${
              timeRange === range
                ? "bg-blue-600 text-white"
                : "text-zinc-200 hover:bg-zinc-800/80"
            }`}
          >
            {range === "7d"
              ? "7 Tage"
              : range === "30d"
              ? "30 Tage"
              : range === "90d"
              ? "90 Tage"
              : "Benutzerdefiniert"}
          </button>
        ))}
      </div>

      {timeRange === "custom" && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "12px"
          }}
          className="flex items-center gap-2 text-xs md:text-sm"
        >
          <input
            type="date"
            value={customStart}
            onChange={handleStartChange}
            style={{
              backgroundColor: "#18181b",
              borderRadius: "8px",
              border: "1px solid #27272a",
              padding: "6px 8px",
              color: "#e4e4e7",
              fontSize: "12px"
            }}
            className="bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-100 text-xs md:text-sm"
          />
          <span
            style={{ color: "#a1a1aa" }}
            className="text-zinc-400"
          >
            bis
          </span>
          <input
            type="date"
            value={customEnd}
            onChange={handleEndChange}
            style={{
              backgroundColor: "#18181b",
              borderRadius: "8px",
              border: "1px solid #27272a",
              padding: "6px 8px",
              color: "#e4e4e7",
              fontSize: "12px"
            }}
            className="bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-100 text-xs md:text-sm"
          />
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => onChangeRange("custom")}
          >
            Anwenden
          </Button>
        </div>
      )}
    </div>
  );
}