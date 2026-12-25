import type { Block } from "../data/journal";

const Table = ({ table }: { table: NonNullable<Block["table"]> }) => (
  <div className="my-3 overflow-hidden rounded-[20px] bg-white px-5 sm:px-7">
    <table className="w-full text-left text-base">
      <thead>
        <tr>
          {table.head.map((h, i) => (h ? <th key={h} scope="col" className="t-small py-4 pr-4 font-medium text-ember">{h}</th> : <td key={i} />))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map(([first, ...cells]) => (
          <tr key={first} className="border-t border-line">
            <th scope="row" className="py-3.5 pr-4 align-top font-medium">
              {first}
            </th>
            {cells.map((c) => (
              <td key={c} className="py-3.5 pr-4 align-top text-stone last:pr-0">
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Article text */
export const Prose = ({ blocks }: { blocks: Block[] }) => (
  <div className="flex flex-col gap-5 text-lg leading-[1.65]">
    {blocks.map((b, i) => {
      if (b.h) return <h2 key={i} className="t-title pt-6">{b.h}</h2>;
      if (b.quote) return <blockquote key={i} className="t-statement my-6 border-l-2 border-clay pl-6 lg:-ml-6.5">“{b.quote}”</blockquote>;
      if (b.table) return <Table key={i} table={b.table} />;
      if (b.list)
        return (
          <ul key={i} className="flex flex-col gap-3">
            {b.list.map((t) => (
              <li key={t} className="flex gap-4">
                <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-clay" />
                {t}
              </li>
            ))}
          </ul>
        );
      return <p key={i}>{b.p}</p>;
    })}
  </div>
);
