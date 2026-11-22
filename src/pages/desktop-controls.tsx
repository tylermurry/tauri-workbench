import { Combobox } from "@base-ui/react/combobox";
import { Menubar } from "@base-ui/react/menubar";
import { Toggle } from "@base-ui/react/toggle";
import { ChevronDown, Search, Star, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Demo } from "./example";

export function ButtonGroupExample() {
  const [zoom, setZoom] = useState(100);
  return (
    <Demo title="Button group and toggle">
      <div className="demo-row">
        <div role="group" aria-label="Zoom" className="inline-flex items-center rounded-md border bg-card">
          <Button variant="ghost" size="icon-sm" aria-label="Zoom out" disabled={zoom === 50} onClick={() => setZoom(zoom - 25)}><ZoomOut /></Button>
          <output aria-label="Zoom level" className="min-w-12 text-center text-xs tabular-nums">{zoom}%</output>
          <Button variant="ghost" size="icon-sm" aria-label="Zoom in" disabled={zoom === 200} onClick={() => setZoom(zoom + 25)}><ZoomIn /></Button>
        </div>
        <Toggle className="wb-button aria-pressed:bg-accent aria-pressed:text-accent-foreground" data-variant="outline" aria-label="Favorite"><Star /> Favorite</Toggle>
      </div>
    </Demo>
  );
}

export function NativeFieldsExample() {
  const [volume, setVolume] = useState(60);
  return (
    <Demo title="Date, number, and slider">
      <div className="demo-grid">
        <label className="field-label">Review date<Input type="date" defaultValue="2026-11-30" /></label>
        <label className="field-label">Retry limit<Input type="number" min={0} max={10} defaultValue={3} /></label>
        <label className="field-label col-span-full">
          <span className="flex justify-between">Playback volume <output>{volume}%</output></span>
          <input type="range" aria-label="Playback volume" className="w-full accent-primary" value={volume} onChange={event => setVolume(event.currentTarget.valueAsNumber)} />
        </label>
      </div>
    </Demo>
  );
}

const projects = ["Atlas", "Cedar", "Northstar", "Summit"];

export function ComboboxExample() {
  return (
    <Demo title="Combobox">
      <Combobox.Root items={projects}>
        <label htmlFor="demo-project" className="field-label">Project</label>
        <Combobox.InputGroup className="relative mt-1">
          <Combobox.Input id="demo-project" className="wb-field pr-9" placeholder="Find a project…" />
          <Combobox.Trigger
            className="absolute top-1 right-1"
            render={<Button variant="ghost" size="icon-sm" aria-label="Show projects" />}
          ><ChevronDown /></Combobox.Trigger>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner className="z-50" sideOffset={5}>
            <Combobox.Popup className="wb-popup wb-menu wb-select-popup">
              <Combobox.Empty className="px-2 text-xs text-muted-foreground empty:hidden">No matching projects.</Combobox.Empty>
              <Combobox.List>
                {(project: string) => <Combobox.Item key={project} value={project} className="wb-menu-item">{project}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </Demo>
  );
}

const menus = [
  { label: "File", commands: ["New project", "Save copy", "Export report"] },
  { label: "Edit", commands: ["Undo edit", "Rename project"] },
  { label: "View", commands: ["Show activity", "Reset layout"] },
];

export function MenubarExample() {
  return (
    <Demo title="Application menubar">
      <Menubar aria-label="Demo application commands" className="inline-flex gap-1 rounded-md border bg-card p-1">
        {menus.map(({ label, commands }) => (
          <DropdownMenu key={label}>
            <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>{label}</DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {commands.map(command => <DropdownMenuItem key={command} onClick={() => toast.info(command)}>{command}</DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
        ))}
      </Menubar>
    </Demo>
  );
}

const commands = ["Open project", "Find in files", "Show activity", "Export report", "Reset layout"];

export function CommandPaletteExample() {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  return (
    <Demo title="Command palette">
      <Combobox.Root
        items={commands} value={null} inline open={open} onOpenChange={setOpen} autoHighlight
        onValueChange={command => {
          if (typeof command !== "string") return;
          toast.info(command);
          setOpen(false);
        }}
      >
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button variant="outline" />}><Search /> Find a command</DialogTrigger>
          <DialogContent initialFocus={input}>
            <DialogHeader><DialogTitle>Command palette</DialogTitle><DialogDescription>Search available workspace commands.</DialogDescription></DialogHeader>
            <Combobox.Input ref={input} className="wb-field mt-3" aria-label="Search commands" placeholder="Search commands…" />
            <Combobox.Empty className="mt-2 text-muted-foreground empty:hidden">No matching commands.</Combobox.Empty>
            <Combobox.List className="mt-2">
              {(command: string) => <Combobox.Item key={command} value={command} className="wb-menu-item">{command}</Combobox.Item>}
            </Combobox.List>
          </DialogContent>
        </Dialog>
      </Combobox.Root>
    </Demo>
  );
}
