import { Panel } from '../components/Panel';

type Berth = { code: string; boat: string | null; until: string | null; state: 'free' | 'held' | 'taken' };

export function Berths({ berths }: { berths: Berth[] }) {
  return (
    <main className="mx-auto max-w-[1120px] bg-ground px-6 py-8 text-body text-ink">
      <Panel title="Berths tonight" action={<a className="text-label text-accent underline" href="/berths/new">Assign a berth</a>}>
        <table className="w-full">
          <thead>
            <tr className="border-b border-line text-left text-label text-muted">
              <th scope="col" className="py-2">Berth</th>
              <th scope="col">Boat</th>
              <th scope="col">Leaves</th>
            </tr>
          </thead>
          <tbody>
            {berths.map((b) => (
              <tr key={b.code} className="border-b border-line">
                <td className="py-3 font-mono">{b.code}</td>
                <td>{b.boat ?? 'Free'}</td>
                <td className="text-muted">{b.until ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </main>
  );
}
