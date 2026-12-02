import { useState } from "react";

import { HelpPopover } from "@/components/ui/HelpPopover";
import { setMonthlyIncome, useMonthlyIncome } from "@/lib/receipt/income";
import { cardClass, inputClass } from "@/lib/ui/styles";

export function IncomeSection() {
  const income = useMonthlyIncome();
  const [draft, setDraft] = useState(() => income?.toString() ?? "");

  function commit() {
    const value = draft.trim() === "" ? undefined : Math.floor(Number(draft));
    setMonthlyIncome(value);
    setDraft(
      value !== undefined && Number.isSafeInteger(value) && value > 0
        ? String(value)
        : "",
    );
  }

  return (
    <div className={cardClass}>
      <label className="grid gap-4">
        <span className="text-std-20B-150 text-solid-gray-900 flex items-center gap-1">
          月の収入
          <HelpPopover id="settings-income-help" label="月の収入の説明">
            統計画面の月別の支出推移に、収入の目安として線を引きます。
            空欄にすると線を表示しません。
          </HelpPopover>
        </span>
        <span className="flex max-w-80 items-center gap-2">
          <input
            name="monthlyIncome"
            className={`${inputClass} text-right tabular-nums`}
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            placeholder="未設定"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commit}
            onKeyDown={(event) => {
              if (event.key === "Enter") commit();
            }}
          />
          <span className="text-std-16N-170 text-solid-gray-800 shrink-0">
            円
          </span>
        </span>
      </label>
    </div>
  );
}
