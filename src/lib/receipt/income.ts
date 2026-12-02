import { useSyncExternalStore } from "react";

import { createStore } from "@/lib/utils/store";

const monthlyIncomeKey = "cash-kitty-v2.monthly-income";

function loadMonthlyIncome() {
  const value = Number(localStorage.getItem(monthlyIncomeKey));
  return Number.isSafeInteger(value) && value > 0 ? value : undefined;
}

const store = createStore<{ monthly: number | undefined }>({
  monthly: loadMonthlyIncome(),
});

export function useMonthlyIncome() {
  return useSyncExternalStore(store.subscribe, store.get).monthly;
}

export function setMonthlyIncome(next: number | undefined) {
  const monthly =
    next !== undefined && Number.isSafeInteger(next) && next > 0
      ? next
      : undefined;
  if (monthly === undefined) localStorage.removeItem(monthlyIncomeKey);
  else localStorage.setItem(monthlyIncomeKey, String(monthly));
  store.update({ monthly });
}
