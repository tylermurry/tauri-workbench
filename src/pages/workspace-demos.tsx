import { Accordion } from "@base-ui/react/accordion";
import { Avatar } from "@base-ui/react/avatar";
import { ArrowDown, ArrowUp, ChevronDown, File, Folder, Search } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Demo } from "./example";

const folders = [
  { name: "Documents", files: ["Brief.md", "Release notes.md"] },
  { name: "Reports", files: ["Activity.csv", "Usage.csv"] },
];

export function FileListExample() {
  const [file, setFile] = useState(folders[0].files[0]);
  return (
    <Demo title="File browser">
      <div className="kitchen-split">
        <div className="kitchen-file-list" role="group" aria-label="Project folders">
          {folders.map((folder, index) => (
            <details key={folder.name} open={index === 0}>
              <summary className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-hover">
                <Folder aria-hidden="true" size={14} />{folder.name}
              </summary>
              <ul className="ml-2">
                {folder.files.map(name => (
                  <li key={name}><Button size="sm" variant="ghost" className="w-full justify-start aria-pressed:bg-accent aria-pressed:text-accent-foreground" aria-pressed={file === name} onClick={() => setFile(name)}><File /><span className="truncate">{name}</span></Button></li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="min-w-0 p-3">
          <p className="text-xs text-muted-foreground">Selected file</p>
          <p className="mt-1 font-medium wrap-anywhere">{file}</p>
        </div>
      </div>
    </Demo>
  );
}

const records = [
  { name: "Archive migration", status: "Complete", owner: "Alex" },
  { name: "Export report", status: "Queued", owner: "Morgan" },
  { name: "Import workspace", status: "Running", owner: "Sam" },
  { name: "Rebuild index", status: "Complete", owner: "Morgan" },
  { name: "Review activity", status: "Queued", owner: "Alex" },
  { name: "Sync settings", status: "Complete", owner: "Sam" },
] as const;
const pageSize = 3;

export function DataTableExample() {
  const [query, setQuery] = useState("");
  const [ascending, setAscending] = useState(true);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const search = query.trim().toLowerCase();
  const results = records.filter(record => Object.values(record).some(value => value.toLowerCase().includes(search)));
  results.sort((a, b) => ascending ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
  const visible = results.slice(page * pageSize, (page + 1) * pageSize);

  return (
    <Demo title="Data table" description="Search, sort by task name, select a row, or page through results.">
      <div className="grid gap-3">
        <div className="icon-input"><Search /><Input type="search" aria-label="Filter tasks" placeholder="Filter tasks…" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} /></div>
        <div className="overflow-x-auto rounded-md border bg-card">
          <table aria-label="Demo tasks" className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th scope="col" aria-sort={ascending ? "ascending" : "descending"} className="p-1">
                  <Button size="sm" variant="ghost" onClick={() => { setAscending(!ascending); setPage(0); }}>
                    Task {ascending ? <ArrowUp /> : <ArrowDown />}
                  </Button>
                </th>
                <th scope="col" className="px-2">Status</th>
                <th scope="col" className="px-2">Owner</th>
              </tr>
            </thead>
            <tbody>
              {visible.map(record => (
                <tr key={record.name} className="border-t has-[aria-pressed=true]:bg-accent has-[aria-pressed=true]:text-accent-foreground">
                  <td className="p-1"><Button size="sm" variant="ghost" aria-pressed={selected === record.name} onClick={() => setSelected(selected === record.name ? null : record.name)}>{record.name}</Button></td>
                  <td className="px-2"><Badge variant={record.status === "Complete" ? "success" : "secondary"}>{record.status}</Badge></td>
                  <td className="px-2">{record.owner}</td>
                </tr>
              ))}
              {visible.length === 0 && <tr><td colSpan={3} className="px-3 py-4 text-muted-foreground">No matching tasks.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground" aria-live="polite">
            {results.length === 0 ? "0 tasks" : `${page * pageSize + 1}–${page * pageSize + visible.length} of ${results.length}`}
          </span>
          <div className="demo-row">
            <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
            <Button size="sm" variant="outline" disabled={(page + 1) * pageSize >= results.length} onClick={() => setPage(page + 1)}>Next</Button>
          </div>
        </div>
      </div>
    </Demo>
  );
}

export function AccordionExample() {
  return (
    <Demo title="Accordion">
      <Accordion.Root className="grid divide-y rounded-md border bg-card">
        {[
          ["General", "Set the workspace name and description."],
          ["Sync", "Choose which files to sync across devices."],
          ["Storage", "Review local files and cached downloads."],
        ].map(([label, content]) => (
          <Accordion.Item key={label} value={label}>
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between px-3 py-2 text-left hover:bg-hover">
                {label}<ChevronDown size={14} className="group-data-panel-open:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="px-3 pb-3 text-xs text-muted-foreground">{content}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Demo>
  );
}

export function CardExample() {
  return (
    <Demo title="Card and avatar">
      <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
        <Avatar.Root aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Avatar.Fallback>MR</Avatar.Fallback>
        </Avatar.Root>
        <div className="min-w-0">
          <p className="font-semibold">Morgan Reed</p>
          <p className="text-xs text-muted-foreground">Workspace administrator</p>
        </div>
        <Badge className="ml-auto" variant="success">Active</Badge>
      </div>
    </Demo>
  );
}

export function ChartExample() {
  return (
    <Demo title="Bar chart">
      <figure className="grid gap-2">
        <figcaption className="text-xs font-medium">Jobs completed this week</figcaption>
        {([["Mon", 5], ["Tue", 8], ["Wed", 4], ["Thu", 10], ["Fri", 7]] as const).map(([day, count]) => (
          <div key={day} className="grid grid-cols-[2.25rem_1fr_1.25rem] items-center gap-2 text-xs">
            <span>{day}</span>
            <span aria-hidden="true" className="h-2 rounded-md bg-secondary">
              <span className="block h-full rounded-md bg-primary" style={{ width: `${count * 10}%` }} />
            </span>
            <span className="text-right tabular-nums">{count}</span>
          </div>
        ))}
      </figure>
    </Demo>
  );
}
