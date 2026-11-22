import { CircleHelp, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Demo } from "./example";

export function DialogExample() {
  return (
    <Demo title="Dialog">
      <Dialog>
        <DialogTrigger render={<Button />}>Edit project</DialogTrigger>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit project</DialogTitle><DialogDescription>Update the name shown in project navigation.</DialogDescription></DialogHeader>
          <label className="field-label mt-4">Project name<Input defaultValue="Northstar" /></label>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <DialogClose render={<Button />} onClick={() => toast.success("Project updated")}>Save changes</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Demo>
  );
}

export function AlertDialogExample() {
  return (
    <Demo title="Alert dialog">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive" />}>Delete draft</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Delete draft?</AlertDialogTitle><AlertDialogDescription>This permanently removes the draft from this workspace.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel render={<Button variant="secondary" />}>Cancel</AlertDialogCancel><AlertDialogCancel render={<Button variant="destructive" />} onClick={() => toast.success("Draft deleted")}>Delete draft</AlertDialogCancel></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Demo>
  );
}

export function PopoverExample() {
  return (
    <Demo title="Popover">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>View settings</PopoverTrigger>
        <PopoverContent><PopoverTitle className="font-semibold">View settings</PopoverTitle><PopoverDescription className="text-xs text-muted-foreground">Density follows the Workbench defaults.</PopoverDescription><PopoverClose render={<Button className="justify-self-start" size="sm" variant="secondary" />}>Done</PopoverClose></PopoverContent>
      </Popover>
    </Demo>
  );
}

export function TooltipExample() {
  return (
    <Demo title="Tooltip">
      <Tooltip><TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Help with shortcuts" />}><CircleHelp /></TooltipTrigger><TooltipContent>Hover or focus to see a tooltip</TooltipContent></Tooltip>
    </Demo>
  );
}

export function DropdownMenuExample() {
  return (
    <Demo title="Dropdown menu">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="More options" />}><MoreHorizontal /></DropdownMenuTrigger>
        <DropdownMenuContent align="start"><DropdownMenuItem onClick={() => toast.success("View duplicated")}>Duplicate view</DropdownMenuItem><DropdownMenuItem disabled>Export view</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem onClick={() => toast.info("Default view restored")}>Reset layout</DropdownMenuItem></DropdownMenuContent>
      </DropdownMenu>
    </Demo>
  );
}

export function ContextMenuExample() {
  return (
    <Demo title="Context menu">
      <ContextMenu>
        <ContextMenuTrigger render={<Button variant="outline" />}>Right-click for actions</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={() => toast.success("Item duplicated")}>Duplicate</ContextMenuItem>
          <ContextMenuItem onClick={() => toast.success("Item archived")}>Archive</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </Demo>
  );
}

export function SheetExample() {
  return (
    <Demo title="Side sheet">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>Open inspector</DialogTrigger>
        <DialogContent className="kitchen-sheet">
          <DialogHeader>
            <DialogTitle>Inspector</DialogTitle>
            <DialogDescription>Review settings for the selected workspace.</DialogDescription>
          </DialogHeader>
          <label className="field-label mt-4">Workspace label<Input defaultValue="Northstar" /></label>
          <DialogFooter><DialogClose render={<Button />}>Done</DialogClose></DialogFooter>
        </DialogContent>
      </Dialog>
    </Demo>
  );
}
