import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { generateQrDataUrl } from "@/lib/exports";

interface QrModalProps {
  url: string | null;
  onClose: () => void;
}

export function QrModal({ url, onClose }: QrModalProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!url) {
      setDataUrl(null);
      setError(null);
      return;
    }
    let cancelled = false;
    generateQrDataUrl(url)
      .then((res) => {
        if (!cancelled) {
          setDataUrl(res);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) setError("Could not generate QR code. Use Copy Share Link instead.");
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <Dialog open={url !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-sm text-center">
        <DialogHeader className="items-center pr-0">
          <DialogTitle>Scan Schedule QR Code</DialogTitle>
          <DialogDescription>
            Scan with your phone camera to open this exact schedule.
          </DialogDescription>
        </DialogHeader>
        <div className="mx-auto flex h-[236px] w-[236px] items-center justify-center rounded-xl bg-white p-3">
          {error ? (
            <p className="text-xs text-slate-700">{error}</p>
          ) : dataUrl ? (
            <img
              src={dataUrl}
              alt="QR code linking to your shared timetable"
              className="h-full w-full rounded"
            />
          ) : (
            <p className="text-xs text-slate-500">Generating QR code…</p>
          )}
        </div>
        <DialogFooter className="justify-center">
          <Button variant="default" onClick={onClose}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
