import { bindShortWords } from "@/data/site";

/** Two short answers side by side, shown above "Než přijdete" on the service pages. */
export function Notes({ notes }: { notes: { title: string; text: string }[] }) {
    return (
        <section className="section pb-0">
            <div className="wrap grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-20">
                {notes.map((note) => (
                    <div key={note.title}>
                        <h2 className="text-title">{note.title}</h2>
                        <p className="mt-4 max-w-[44ch] text-lead text-ink-soft lg:mt-6">{bindShortWords(note.text)}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
