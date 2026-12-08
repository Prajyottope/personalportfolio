const focusAreas = [
  "Arrays",
  "Strings",
  "Trees",
  "Graphs",
  "Dynamic Programming",
];

const LeetCodePage = () => (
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
                700+
              </p>
            </div>
            <span className="text-3xl font-light text-amber-500" aria-hidden="true">
              ↗
            </span>
          </article>
          <article className="flex min-h-[122px] items-center justify-between rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-7">
            <div>
              <p className="text-sm font-medium text-neutral-500">
                Contest rating
              </p>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-neutral-950">
                1650+
              </p>
            </div>
            <span className="text-3xl font-light text-amber-500" aria-hidden="true">
              ↗
            </span>
          </article>
        </div>
      </div>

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

export default LeetCodePage;
