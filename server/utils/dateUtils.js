const IST_TIMEZONE = "Asia/Kolkata";

export const getDateKey = (date = new Date()) => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: IST_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
};

export const getLastNDaysKeys = (days = 7) => {
  const keys = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    keys.push(getDateKey(d));
  }
  return keys;
};

export const calculateStudyStreak = (distinctDateKeysDesc, todayKey, yesterdayKey) => {
  if (!distinctDateKeysDesc.length) return 0;

  const dateSet = new Set(distinctDateKeysDesc);
  let startKey = null;

  if (dateSet.has(todayKey)) {
    startKey = todayKey;
  } else if (dateSet.has(yesterdayKey)) {
    startKey = yesterdayKey;
  } else {
    return 0;
  }

  let streak = 0;
  let cursor = new Date(`${startKey}T00:00:00Z`);

  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    if (!dateSet.has(key)) break;
    streak += 1;
    cursor = new Date(cursor.getTime() - 24 * 60 * 60 * 1000);
  }

  return streak;
};
