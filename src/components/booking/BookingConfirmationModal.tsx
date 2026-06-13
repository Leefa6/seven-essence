"use client";

import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import type { BookingConfirmation } from "@/services/booking/types";
import { LuxuryButton } from "@/components/design/LuxuryButton";

interface BookingConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  confirmation: BookingConfirmation | null;
}

export function BookingConfirmationModal({
  open,
  onOpenChange,
  confirmation,
}: BookingConfirmationModalProps) {
  if (!confirmation) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-[2rem] border-matte-black/10 bg-ivory">
        <p className="text-[10px] uppercase tracking-[0.25em] text-sage">Confirmed</p>
        <h3 className="mt-2 font-serif text-2xl text-matte-black">Request received</h3>
        <p className="mt-4 text-sm text-matte-black/65">
          Reference <strong>{confirmation.id}</strong> — {confirmation.serviceName} with{" "}
          {confirmation.staffName}. We will confirm by email once the booking backend is live.
        </p>
        <LuxuryButton className="mt-6 w-full" onClick={() => onOpenChange(false)}>
          Close
        </LuxuryButton>
      </DialogContent>
    </Dialog>
  );
}
