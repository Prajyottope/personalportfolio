import { useCallback, useEffect, useRef, useState } from "react";
import activitySnapshot from "../data/leetcode-activity.json";

const focusAreas = [
  "Arrays",
  "Strings",
  "Trees",
  "Graphs",
  "Dynamic Programming",
];

const PROFILE_URL = "https://leetcode.com/u/22Bit/";
const ACTIVITY_REFRESH_INTERVAL_MS = 4 * 60 * 60 * 1000;
const ACTIVITY_FEED_URL = import.meta.env.VITE_LEETCODE_ACTIVITY_URL?.trim();
const ACTIVITY_REFRESH_URL =
  import.meta.env.VITE_LEETCODE_REFRESH_URL?.trim() ||
  ACTIVITY_FEED_URL?.replace(/\/leetcode-activity\/?$/, "/leetcode-refresh");
const SNAPSHOT_ACTIVITY = activitySnapshot;
const DAY_MS = 24 * 60 * 60 * 1000;
const INTENSITY_CLASSES = [
  "bg-neutral-100",
  "bg-emerald-100",
  "bg-emerald-300",
  "bg-emerald-500",
  "bg-emerald-700",
];

const validateActivity = (payload) => {
  const isNonNegativeInteger = (value) =>
    Number.isInteger(value) && value >= 0;
  const isDateKey = (date) => {
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return false;
    }

    const timestamp = Date.parse(`${date}T00:00:00.000Z`);
    return (
      Number.isFinite(timestamp) &&
      new Date(timestamp).toISOString().slice(0, 10) === date
    );
  };
  const validDays =
    Array.isArray(payload?.days) &&
    payload.days.every(
      (day) =>
        day &&
        isDateKey(day.date) &&
        isNonNegativeInteger(day.count),
    );

  if (
    !payload ||
    payload.username !== "22Bit" ||
    !isNonNegativeInteger(payload.totalSubmissions) ||
    !isNonNegativeInteger(payload.activeDays) ||
    !isNonNegativeInteger(payload.maxStreak) ||
    !isNonNegativeInteger(payload.totalSolved) ||
    !isNonNegativeInteger(payload.easySolved) ||
    !isNonNegativeInteger(payload.mediumSolved) ||
    !isNonNegativeInteger(payload.hardSolved) ||
    !isNonNegativeInteger(payload.allTimeSubmissions) ||
    !validDays ||
    typeof payload.updatedAt !== "string" ||
    Number.isNaN(Date.parse(payload.updatedAt))
  ) {
    throw new Error("The n8n activity response has an invalid format.");
  }

  return payload;
};

const SubmissionHeatmap = ({ days }) => {
  const submissionsByDate = new Map(
    days.map(({ date, count }) => [date, count]),
  );
  const today = new Date();
  const todayUtc = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  const firstDay = new Date(todayUtc - 364 * DAY_MS);
  const gridStart = new Date(firstDay.getTime());
  gridStart.setUTCDate(gridStart.getUTCDate() - gridStart.getUTCDay());
  const weekCount = Math.ceil(
    (todayUtc - gridStart.getTime() + DAY_MS) / (7 * DAY_MS),
  );
  const maxCount = Math.max(...days.map(({ count }) => count), 1);
  const dates = Array.from({ length: weekCount * 7 }, (_, index) => {
    const timestamp = gridStart.getTime() + index * DAY_MS;
    const date = new Date(timestamp).toISOString().slice(0, 10);
    const isInRange = timestamp >= firstDay.getTime() && timestamp <= todayUtc;

    return {
      date,
      count: isInRange ? submissionsByDate.get(date) ?? 0 : null,
      isInRange,
    };
  });
  const weeks = Array.from({ length: weekCount }, (_, index) =>
    dates.slice(index * 7, index * 7 + 7),
  );
  const visibleMonths = new Set();
  const monthLabels = weeks.map((week) => {
    const firstOfMonth = week.find(
      (day) => day.isInRange && day.date.slice(-2) === "01",
    );
    const firstVisibleDay = week.find((day) => day.isInRange);
    const monthStart =
      firstOfMonth || (visibleMonths.size === 0 ? firstVisibleDay : null);

    if (!monthStart) return "";

    const monthKey = monthStart.date.slice(0, 7);
    if (visibleMonths.has(monthKey)) return "";
    visibleMonths.add(monthKey);

    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(`${monthKey}-01T00:00:00.000Z`));
  });

  return (
    <div
      className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7"
      role="group"
      aria-label="Daily LeetCode submissions for the past year. Hover over a square to see its count."
    >
      <div className="flex w-max gap-2">
        <div
          aria-hidden="true"
          className="mt-5 grid grid-rows-7 items-center gap-1 text-[10px] leading-3 text-neutral-500"
        >
          <span />
          <span>Mon</span>
          <span />
          <span>Wed</span>
          <span />
          <span>Fri</span>
          <span />
        </div>
        <div>
          <div
            className="mb-2 grid h-3 gap-1 text-[10px] leading-3 text-neutral-500"
            style={{ gridTemplateColumns: `repeat(${weekCount}, 12px)` }}
            aria-hidden="true"
          >
            {monthLabels.map((month, index) => (
              <span key={`${month}-${index}`}>{month}</span>
            ))}
          </div>
          <div
            className="grid grid-flow-col grid-rows-7 gap-1"
            style={{ gridTemplateColumns: `repeat(${weekCount}, 12px)` }}
          >
            {dates.map(({ date, count, isInRange }) => {
              if (!isInRange) {
                return <span key={date} aria-hidden="true" className="h-3 w-3" />;
              }

              const intensity = count
                ? Math.min(4, Math.ceil((count / maxCount) * 4))
                : 0;
              const submissionText =
                count === 1 ? "1 submission" : `${count} submissions`;

              return (
                <span
                  key={date}
                  title={`${date}: ${submissionText}`}
                  aria-label={`${date}: ${submissionText}`}
                  className={`h-3 w-3 rounded-[2px] ${INTENSITY_CLASSES[intensity]}`}
                />
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
        <p>Hover over a day to see its submission count.</p>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span>Less</span>
          {INTENSITY_CLASSES.map((color) => (
            <span key={color} className={`h-3 w-3 rounded-[2px] ${color}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
};

const LeetCodePage = () => {
  const [activity, setActivity] = useState(SNAPSHOT_ACTIVITY);
  const [isLive, setIsLive] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [feedError, setFeedError] = useState("");
  const activeRequest = useRef(null);
  const activityRef = useRef(SNAPSHOT_ACTIVITY);

  const refreshActivity = useCallback(async (forceRefresh = false) => {
    if (!ACTIVITY_FEED_URL) {
      setFeedError("Live LeetCode data is not configured.");
      return;
    }

    activeRequest.current?.abort();
    const request = new AbortController();
    activeRequest.current = request;
    setIsRefreshing(true);

    try {
      const previousUpdatedAt = activityRef.current.updatedAt;
      if (forceRefresh) {
        const triggerResponse = await fetch(ACTIVITY_REFRESH_URL, {
          method: "POST",
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: request.signal,
        });
        if (!triggerResponse.ok) {
          throw new Error(
            `n8n refresh request failed (${triggerResponse.status}).`,
          );
        }
      }

      const deadline = forceRefresh ? Date.now() + 45_000 : 0;
      while (true) {
        const response = await fetch(ACTIVITY_FEED_URL, {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: request.signal,
        });

        if (!response.ok) {
          throw new Error(`n8n activity request failed (${response.status}).`);
        }

        const payload = validateActivity(await response.json());
        if (
          !forceRefresh ||
          Date.parse(payload.updatedAt) > Date.parse(previousUpdatedAt)
        ) {
          activityRef.current = payload;
          setActivity(payload);
          setIsLive(true);
          setFeedError("");
          break;
        }

        if (Date.now() >= deadline) {
          throw new Error("Timed out waiting for n8n to refresh LeetCode data.");
        }
        await new Promise((resolve) => window.setTimeout(resolve, 1500));
      }
    } catch (error) {
      if (request.signal.aborted) return;

      console.error("Could not refresh LeetCode activity from n8n.", error);
      setFeedError("Could not refresh from n8n; showing the latest saved data.");
    } finally {
      if (activeRequest.current === request) {
        activeRequest.current = null;
        setIsRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!ACTIVITY_FEED_URL) return undefined;

    void refreshActivity();
    const intervalId = window.setInterval(
      () => void refreshActivity(),
      ACTIVITY_REFRESH_INTERVAL_MS,
    );

    return () => {
      window.clearInterval(intervalId);
      activeRequest.current?.abort();
      activeRequest.current = null;
    };
  }, [refreshActivity]);

  const stats = activity;
  const lastUpdated = new Date(activity.updatedAt).toLocaleString();
  const statusText = feedError
    ? `${feedError} Showing saved data from ${lastUpdated}.`
    : isLive
      ? `Live activity last updated ${lastUpdated}.`
      : ACTIVITY_FEED_URL
        ? `Profile snapshot last updated ${lastUpdated}.`
        : `n8n feed URL is not configured; showing the saved profile snapshot from ${lastUpdated}.`;

  return (
    <section
      id="leetcode"
      className="min-h-screen bg-white px-5 pb-20 pt-32 text-neutral-950 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 border-b border-neutral-200 pb-8 sm:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
            LeetCode · Activity
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            LeetCode Activity
          </h2>
          <p className="mt-3 text-base text-neutral-600 sm:text-lg">
            Prajyot Tope · Problem Solving · Java
          </p>
        </header>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="flex min-h-[260px] flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-sm font-bold text-amber-700">
                LC
              </span>
              <div>
                <p className="text-sm font-semibold text-neutral-950">
                  LeetCode
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  Computer Science
                </p>
              </div>
            </div>
            <div className="mt-10">
              <p className="text-sm text-neutral-500">Coding focus</p>
              <p className="mt-2 text-xl font-medium tracking-tight text-neutral-900 sm:text-2xl">
                Data Structures &amp; Algorithms
              </p>
            </div>
          </section>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <article className="flex min-h-[122px] items-center justify-between rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-7">
              <div>
                <p className="text-sm font-medium text-neutral-500">
                  Problems solved
                </p>
                <p className="mt-2 text-4xl font-semibold tracking-tight text-neutral-950">
                  {activity.totalSolved?.toLocaleString() ?? "600+"}
                </p>
              </div>
              <span className="text-3xl font-light text-amber-500" aria-hidden="true">
                ↗
              </span>
            </article>
            <article className="flex min-h-[122px] items-center justify-between rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-7">
              <div>
                <p className="text-sm font-medium text-neutral-500">
                  Highest contest rating
                </p>
                <p className="mt-2 text-4xl font-semibold tracking-tight text-neutral-950">
                  1675
                </p>
              </div>
              <span className="text-3xl font-light text-amber-500" aria-hidden="true">
                ↗
              </span>
            </article>
          </div>
        </div>

        <section className="mt-12 border-t border-neutral-200 pt-8 sm:mt-16 sm:pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Submission activity · past year
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
                LeetCode submissions
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void refreshActivity(true)}
                disabled={isRefreshing}
                title={
                  ACTIVITY_FEED_URL
                    ? "Fetch the latest LeetCode activity"
                    : "Live data is unavailable until the activity feed is configured"
                }
                aria-label={
                  isRefreshing
                    ? "Fetching latest LeetCode activity"
                    : "Fetch latest LeetCode activity"
                }
                className={`rounded-full px-3 py-1 text-xs font-medium transition disabled:cursor-wait disabled:opacity-60 ${
                  isLive
                    ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {isRefreshing
                  ? "Fetching…"
                  : isLive
                    ? "Live · refresh"
                    : "Snapshot"}
              </button>
              <a
                href={PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-neutral-800 underline decoration-neutral-300 underline-offset-4 transition hover:decoration-neutral-800"
              >
                Open LeetCode profile ↗
              </a>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Submissions · past year", stats.totalSubmissions],
              ["Submissions · all time", stats.allTimeSubmissions ?? "—"],
              ["Active days", stats.activeDays],
              ["Max streak", `${stats.maxStreak} days`],
            ].map(([label, value]) => (
              <article
                key={label}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5"
              >
                <p className="text-sm text-neutral-500">{label}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950">
                  {typeof value === "number" ? value.toLocaleString() : value}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              ["Easy solved", activity.easySolved],
              ["Medium solved", activity.mediumSolved],
              ["Hard solved", activity.hardSolved],
            ].map(([label, value]) => (
              <article
                key={label}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5"
              >
                <p className="text-sm text-neutral-500">{label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950">
                  {typeof value === "number" ? value.toLocaleString() : "—"}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-5">
            <SubmissionHeatmap days={activity.days} />
          </div>
          <p className="mt-3 text-sm text-neutral-500" aria-live="polite">
            {statusText}
          </p>
        </section>

        <section className="mt-12 border-t border-neutral-200 pt-8 sm:mt-16 sm:pt-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Practice areas
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
              Problem Solving
            </h2>
          </div>
          <ul className="mt-6 flex flex-wrap gap-3">
            {focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700"
              >
                {area}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
};

export default LeetCodePage;
