import {
  Calendar,
  ChevronDown,
  Download,
  FileText,
  FolderOpen,
  Link2,
  Monitor,
  QrCode,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ExportMenuProps {
  onExportPng: (format: "desktop" | "mobile" | "paper") => void;
  onExportIcs: () => void;
  onCopyShareLink: () => void;
  onOpenQr: () => void;
  onOpenDrafts: () => void;
}

export function ExportMenu({
  onExportPng,
  onExportIcs,
  onCopyShareLink,
  onOpenQr,
  onOpenDrafts,
}: ExportMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" size="sm" className="h-8 gap-1.5">
          <Download className="h-3.5 w-3.5" />
          Export
          <ChevronDown className="h-3 w-3 opacity-80" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Export &amp; Share</DropdownMenuLabel>
        <DropdownMenuItem onSelect={() => onExportPng("desktop")}>
          <Monitor className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-semibold">Desktop PNG (16:9)</div>
            <div className="text-[11px] text-subtle-foreground">Dark schedule wallpaper</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onExportPng("mobile")}>
          <Smartphone className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-semibold">Phone PNG (9:16)</div>
            <div className="text-[11px] text-subtle-foreground">Vertical lockscreen layout</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onExportPng("paper")}>
          <FileText className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-semibold">Printable PNG (White)</div>
            <div className="text-[11px] text-subtle-foreground">High-contrast ink-friendly image</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onExportIcs}>
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-semibold">iCalendar (.ics)</div>
            <div className="text-[11px] text-subtle-foreground">Google, Apple &amp; Outlook (IST)</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={onCopyShareLink}>
          <Link2 className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-semibold">Copy Share Link</div>
            <div className="text-[11px] text-subtle-foreground">URL with your selected courses</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={onOpenQr}>
          <QrCode className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-semibold">QR Code</div>
            <div className="text-[11px] text-subtle-foreground">Open schedule on phone</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onOpenDrafts}>
          <FolderOpen className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-semibold">Save / Manage Drafts</div>
            <div className="text-[11px] text-subtle-foreground">Compare alternate schedules</div>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
