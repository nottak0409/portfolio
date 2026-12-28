import Header from "../header";
import profile from "./profile.json";

export default function Resume() {
  return (
    <div className="relative min-h-screen text-white">
      <div className="fixed inset-0 bg-[url('/stars.webp')] bg-cover bg-center brightness-[.32]" />
      <Header />
      <main className="relative mx-auto max-w-3xl space-y-12 px-6 pb-24 pt-32 leading-8">
        <section className="space-y-5">
          <p className="text-sm tracking-widest text-sky-200">NODA TAKUMA / RESUME</p>
          <h1 className="text-3xl font-bold">職務経歴</h1>
          <p>{profile.summary}</p>
          <a href="/resume.pdf" download className="inline-block rounded-full border border-sky-200/60 px-5 py-2 text-sm hover:bg-white/10">
            職務経歴書をダウンロード（PDF）
          </a>
        </section>
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">主な実績</h2>
          {profile.projects.map(([title, text]) => (
            <article key={title}>
              <h3 className="mb-2 text-lg font-bold text-sky-200">{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>
        {[{ title: "経歴", rows: profile.history }, { title: "技術スタック", rows: profile.skills }].map(({title, rows}) => (
          <section key={title}>
            <h2 className="mb-4 text-2xl font-bold">{title}</h2>
            <dl className="divide-y divide-white/20">
              {rows.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-medium text-sky-200">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <section>
          <h2 className="mb-4 text-2xl font-bold">資格・試験合格</h2>
          <ul className="list-disc space-y-1 pl-5 marker:text-sky-200">
            {profile.certifications.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </main>
    </div>
  );
}
