import { Link } from "react-router-dom";
import { PackagePicker } from "../components/PackagePicker";
import { Photo } from "../components/Photo";
import { Note } from "../components/ui";
import { compareRows, packages } from "../data/packages";

export const Packages = () => (
  <>
    <section className="bg-white pt-28 pb-18 lg:pt-41 lg:pb-30">
      <div className="wrap flex flex-col gap-10">
        <PackagePicker as="h1" />
        <Note className="self-center">
          Sample prices for a quiet week. Packages run on fixed arrival days, which is why they cost less than the same nights booked one by one.
        </Note>
      </div>
    </section>

    <section aria-labelledby="compare" className="wrap section-y flex flex-col gap-10 lg:gap-14">
      <h2 id="compare" data-split className="t-h2">
        Side by side.
      </h2>
      <div className="hidden md:block">
        <table className="w-full table-fixed border-separate border-spacing-x-0 text-left">
          <caption className="unseen">Comparison of the three packages</caption>
          <thead>
            <tr>
              <td className="w-[16%]" />
              {packages.map((p) => (
                <th key={p.id} scope="col" className="px-3 pb-6 align-bottom font-normal">
                  <Link to={`/packages/${p.id}`} className="group flex flex-col gap-4">
                    <span className="relative block aspect-[4/2.6] overflow-hidden rounded-[20px]">
                      <Photo name={p.photo} alt="" sizes="(min-width: 1366px) 370px, 30vw" className={`transition-transform duration-1000 ease-out-soft group-hover:scale-105 ${p.focus}`} />
                    </span>
                    <span className="t-item link-line self-start">{p.name}</span>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compareRows.map((r) => (
              <tr key={r.label}>
                <th scope="row" className="t-small border-t border-line py-4.5 pr-3 align-top font-medium text-ember">
                  {r.label}
                </th>
                {r.values.map((v, i) => (
                  <td key={packages[i].id} className="border-t border-line px-3 py-4.5 align-top">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="flex flex-col gap-4 md:hidden">
        {packages.map((p, i) => (
          <li key={p.id} className="flex flex-col gap-5 rounded-[28px] bg-white p-3 pb-5">
            <span className="relative block aspect-[4/2.4] overflow-hidden rounded-[20px]">
              <Photo name={p.photo} alt="" sizes="100vw" className={p.focus} />
            </span>
            <h3 className="t-title px-3">
              <Link to={`/packages/${p.id}`} className="underline decoration-clay decoration-1 underline-offset-6">
                {p.name}
              </Link>
            </h3>
            <dl className="px-3">
              {compareRows.map((r) => (
                <div key={r.label} className="flex justify-between gap-6 border-t border-line py-3">
                  <dt className="t-small pt-0.5 text-ember">{r.label}</dt>
                  <dd className="text-right">{r.values[i]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  </>
);
