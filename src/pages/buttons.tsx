import { LoaderCircle, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Demo } from "./example";

export function ButtonExamples() {
  const [loading, setLoading] = useState(false);

  async function sync() {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 850));
    setLoading(false);
    toast.success("Workspace synced");
  }

  return (
    <>
      <Demo title="Button variants" description="Use each variant to communicate the weight of an action.">
        <div className="demo-row">
          <Button onClick={() => toast.success("Changes saved")}>Save changes</Button>
          <Button variant="secondary" onClick={() => toast.success("Draft saved")}>Save draft</Button>
          <Button variant="outline" onClick={() => toast.info("Export prepared")}>Export</Button>
          <Button variant="ghost" onClick={() => toast.info("Changes reset")}>Reset</Button>
          <Button variant="destructive" onClick={() => toast.error("Draft deleted")}>Delete draft</Button>
          <Button variant="outline" size="icon" aria-label="Add item" onClick={() => toast.success("Item added")}><Plus /></Button>
        </div>
      </Demo>
      <Demo title="Button states and sizes">
        <div className="demo-row">
          <Button disabled>Unavailable</Button>
          <Button variant="secondary" disabled={loading} aria-busy={loading} onClick={sync}>
            {loading && <LoaderCircle className="motion-safe:animate-spin" />}{loading ? "Syncing…" : "Sync workspace"}
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.success("Compact action completed")}>Compact action</Button>
        </div>
      </Demo>

    </>
  );
}
