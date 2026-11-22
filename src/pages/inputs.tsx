import { Folder, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Demo } from "./example";

export function InputExamples() {
  return (
    <Demo title="Text fields">
      <div className="demo-grid">
        <label className="field-label">Project name<Input placeholder="Enter a name" /></label>
        <label className="field-label">Search<span className="icon-input"><Search /><Input type="search" placeholder="Search projects" /></span></label>
        <label className="field-label">Project folder<span className="icon-input"><Folder /><Input defaultValue="~/Projects/northstar" /></span></label>
        <label className="field-label">Workspace ID<Input value="ws-0041" disabled /></label>
        <label className="field-label">Project key<Input defaultValue="north star" aria-invalid="true" aria-describedby="key-error" /><span id="key-error" className="text-destructive">Use letters and numbers, without spaces.</span></label>
      </div>
    </Demo>
  );
}

export function SelectExample() {
  return (
    <Demo title="Select">
      <div className="field-label max-w-64">
        <label htmlFor="input-status">Status</label>
        <Select defaultValue="Active">
          <SelectTrigger id="input-status"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["Active", "Paused", "Complete"].map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
    </Demo>
  );
}

export function TextareaExample() {
  return (
    <Demo title="Textarea">
      <label className="field-label max-w-md">Description<Textarea placeholder="Add a short description…" /></label>
    </Demo>
  );
}
