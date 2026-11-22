import { ChevronDown, Folder, LayoutDashboard, ListTodo, Settings } from "lucide-react";
import { useState } from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Demo } from "./example";

const sections = [{ name: "Overview", icon: LayoutDashboard }, { name: "Tasks", icon: ListTodo }, { name: "Settings", icon: Settings }];

export function BreadcrumbExample() {
  return (
    <Demo title="Breadcrumb">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>Projects</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>Northstar</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Demo>
  );
}

export function CollapsibleExample() {
  return (
    <Demo title="Collapsible">
      <Collapsible className="max-w-72">
        <CollapsibleTrigger render={<Button variant="ghost" className="nav-item collapse-trigger" />}>
          <Folder /> Project paths <ChevronDown className="ml-auto" />
        </CollapsibleTrigger>
        <CollapsibleContent className="grid gap-2 px-2 pt-2">
          <code>~/Projects/northstar</code>
          <code>~/Projects/shared</code>
        </CollapsibleContent>
      </Collapsible>
    </Demo>
  );
}

export function SidebarExample() {
  const [selected, setSelected] = useState("Overview");
  return (
    <Demo title="Sidebar navigation" description="Select a destination to update the adjacent panel.">
      <div className="navigation-demo">
        <nav aria-label="Example project navigation" className="grid gap-1 rounded-lg border bg-sidebar p-2">
          {sections.map(({ name, icon: Icon }) => (
            <Button key={name} className="nav-item" variant="ghost" aria-current={selected === name ? "page" : undefined} onClick={() => setSelected(name)}>
              <Icon /><span>{name}</span>
            </Button>
          ))}
        </nav>
        <h3 className="pt-2">{selected}</h3>
      </div>
    </Demo>
  );
}
