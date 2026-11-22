import { LayoutGrid, List } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Demo } from "./example";

export function CheckboxExample() {
  return (
    <Demo title="Checkbox">
      <div className="grid gap-3">
        <label className="flex items-center gap-2"><Checkbox defaultChecked /> Restore previous session</label>
        <label className="flex items-center gap-2"><Checkbox /> Show hidden files</label>
        <label className="flex items-center gap-2"><Checkbox disabled /> Use workspace defaults</label>
      </div>
    </Demo>
  );
}

export function RadioGroupExample() {
  return (
    <Demo title="Radio group">
      <RadioGroup defaultValue="project" aria-label="Default launch view" className="grid gap-3">
        <label className="flex items-center gap-2"><RadioGroupItem value="project" /> Open last project</label>
        <label className="flex items-center gap-2"><RadioGroupItem value="welcome" /> Open welcome screen</label>
        <label className="flex items-center gap-2"><RadioGroupItem value="empty" /> Open empty window</label>
      </RadioGroup>
    </Demo>
  );
}

export function SwitchExample() {
  return (
    <Demo title="Switch">
      <label className="flex items-center gap-2"><Switch defaultChecked /> Enable notifications</label>
    </Demo>
  );
}

export function TabsExample() {
  return (
    <Demo title="Tabs">
      <Tabs defaultValue="details">
        <TabsList aria-label="Project views">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="archive" disabled>Archive</TabsTrigger>
        </TabsList>
        <TabsContent value="details" className="pt-3">Details about the current project.</TabsContent>
        <TabsContent value="history" className="pt-3">Recent changes to the project.</TabsContent>
      </Tabs>
    </Demo>
  );
}

export function ToggleGroupExample() {
  return (
    <Demo title="Toggle group">
      <ToggleGroup defaultValue={["list"]} aria-label="Layout">
        <ToggleGroupItem value="list" aria-label="List layout"><List /></ToggleGroupItem>
        <ToggleGroupItem value="grid" aria-label="Grid layout"><LayoutGrid /></ToggleGroupItem>
      </ToggleGroup>
    </Demo>
  );
}
