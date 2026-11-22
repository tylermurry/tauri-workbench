import { CircleAlert, CircleCheck, FolderOpen, LoaderCircle, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Demo } from "./example";

export function AlertExample() {
  const [failed, setFailed] = useState(true);
  return (
    <Demo title="Inline alert">
      <div className="grid max-w-sm gap-3">
        {failed ? <Alert variant="destructive"><CircleAlert /><AlertTitle>Couldn’t load activity</AlertTitle><AlertDescription>Try refreshing this view.</AlertDescription></Alert> :
          <Alert><CircleCheck className="text-success" /><AlertTitle>Activity loaded</AlertTitle><AlertDescription>The workspace is up to date.</AlertDescription></Alert>}
        <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setFailed(value => !value)}>{failed ? "Retry" : "Show error state"}</Button>
      </div>
    </Demo>
  );
}

export function BadgeExample() {
  return (
    <Demo title="Badges">
      <div className="demo-row">
        <Badge>In progress</Badge><Badge variant="secondary">To do</Badge><Badge variant="outline">Draft</Badge>
        <Badge variant="success">Done</Badge><Badge variant="warning">Needs review</Badge><Badge variant="destructive">Blocked</Badge>
      </div>
    </Demo>
  );
}

export function EmptyExample() {
  const [created, setCreated] = useState(false);
  return (
    <Demo title="Empty state">
      <Empty>
        <EmptyMedia><FolderOpen size={18} /></EmptyMedia>
        <EmptyTitle>{created ? "Project created" : "No projects yet"}</EmptyTitle>
        <EmptyDescription>{created ? "Northstar has been added to the workspace." : "Create a project to get started."}</EmptyDescription>
        <Button variant="secondary" size="sm" onClick={() => setCreated(value => !value)}>
          {!created && <Plus />}{created ? "Reset example" : "Create project"}
        </Button>
      </Empty>
    </Demo>
  );
}

export function ProgressExample() {
  const [progress, setProgress] = useState(50);
  return (
    <Demo title="Progress">
      <div className="grid max-w-sm gap-3">
        <Progress value={progress}><ProgressLabel>Workspace setup</ProgressLabel><ProgressValue /></Progress>
        <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setProgress(value => value === 100 ? 0 : value + 25)}>
          {progress === 100 ? "Reset progress" : "Advance progress"}
        </Button>
      </div>
    </Demo>
  );
}

export function SkeletonExample() {
  const [loading, setLoading] = useState(true);
  return (
    <Demo title="Skeleton">
      <div className="grid max-w-sm gap-3" aria-busy={loading}>
        {loading ? <><Skeleton className="h-3 w-3/5" /><Skeleton className="h-3 w-4/5" /></> :
          <span className="flex items-center gap-2"><CircleCheck size={15} className="text-success" /> Project details loaded</span>}
        <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setLoading(value => !value)}>
          {loading ? "Finish loading" : "Show loading state"}
        </Button>
      </div>
    </Demo>
  );
}

export function SpinnerExample() {
  return <Demo title="Spinner"><p role="status" className="flex items-center gap-2"><LoaderCircle aria-hidden="true" size={16} className="motion-safe:animate-spin" /> Syncing workspace…</p></Demo>;
}

export function ToastExample() {
  return (
    <Demo title="Toast">
      <Button variant="outline" onClick={() => toast.success("Workspace saved", { description: "Your changes are ready." })}>Show toast</Button>
    </Demo>
  );
}
