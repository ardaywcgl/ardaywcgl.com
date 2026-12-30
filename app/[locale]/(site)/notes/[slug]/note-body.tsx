/** Yazılardaki basit biçimi çizer: ## başlık, - liste, `kod` ve paragraf. */
export function NoteBody({ content }: { content: string }) {
  // İlk satırdaki "# Başlık" sayfanın kendi başlığını yinelediği için atlanır.
  const lines = content.split('\n').filter((line) => line.trim() !== '' && !line.startsWith('# '));
  const blocks: React.ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('- ')) {
      const items: string[] = [];
      while (lines[i]?.startsWith('- ')) items.push(lines[i++].slice(2));
      i--;
      blocks.push(
        <ul key={i} className="list-disc space-y-1 pl-6">
          {items.map((item) => <li key={item}>{withCode(item)}</li>)}
        </ul>,
      );
    } else if (lines[i].startsWith('## ')) {
      blocks.push(<h2 key={i} className="pt-6 text-2xl font-black leading-tight tracking-tight">{lines[i].slice(3)}</h2>);
    } else {
      blocks.push(<p key={i}>{withCode(lines[i])}</p>);
    }
  }
  return <div className="space-y-4">{blocks}</div>;
}

function withCode(text: string) {
  return text.split('`').map((part, i) =>
    i % 2 ? <code key={i} className="rounded bg-mist px-1.5 py-0.5 text-[.9em]">{part}</code> : part);
}
