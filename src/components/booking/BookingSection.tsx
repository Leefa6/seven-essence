"use client";

import { useEffect, useState } from "react";
import { Calendar } from "lucide-react";
import { Section } from "@/components/design/Section";
import { Reveal } from "@/components/design/Reveal";
import { BezelCard } from "@/components/design/BezelCard";
import { LuxuryButton } from "@/components/design/LuxuryButton";
import { Eyebrow, SectionTitle, Lead } from "@/components/design/Typography";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BookingConfirmationModal } from "@/components/booking/BookingConfirmationModal";
import { services } from "@/data/services";
import { staffMembers } from "@/data/staff";
import { fetchAvailability, createBooking } from "@/services/booking/booking.service";
import type { AvailabilitySlot, BookingConfirmation } from "@/services/booking/types";
import { cn } from "@/lib/utils";

export function BookingSection() {
  const [serviceId, setServiceId] = useState("");
  const [staffId, setStaffId] = useState("");
  const [date, setDate] = useState("");
  const [slotId, setSlotId] = useState("");
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!serviceId || !staffId || !date) {
      setSlots([]);
      return;
    }
    setLoadingSlots(true);
    // BOOKING BACKEND INTEGRATION GOES HERE — wired via booking.service
    fetchAvailability({ serviceId, staffId, date })
      .then(setSlots)
      .finally(() => setLoadingSlots(false));
  }, [serviceId, staffId, date]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    // BOOKING BACKEND INTEGRATION GOES HERE
    setSubmitting(true);
    try {
      const result = await createBooking({
        serviceId,
        staffId,
        date,
        timeSlotId: slotId,
        client: {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          notes: String(form.get("notes") ?? ""),
        },
      });
      setConfirmation(result);
      setModalOpen(true);
    } finally {
      setSubmitting(false);
    }
  };

  const canSubmit =
    serviceId && staffId && date && slotId && !submitting;

  return (
    <Section id="booking" className="bg-greige/30">
      <Reveal>
        <Eyebrow className="mb-5">Book</Eyebrow>
        <SectionTitle>Reserve your ritual</SectionTitle>
        <Lead className="mt-6">
          Select service, artist, and time. Backend confirmation connects via{" "}
          <code className="text-xs text-camel">/api/booking</code> when ready.
        </Lead>
      </Reveal>

      <form onSubmit={handleSubmit} className="mt-14">
        <BezelCard innerClassName="!p-0">
          <div className="grid lg:grid-cols-2 lg:divide-x lg:divide-matte-black/8">
            <div className="space-y-6 p-6 md:p-10">
              <Field label="Service" id="service">
                <Select value={serviceId} onValueChange={setServiceId}>
                  <SelectTrigger id="service">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name} — from ${s.priceFrom}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field label="Artist" id="staff">
                <Select value={staffId} onValueChange={setStaffId}>
                  <SelectTrigger id="staff">
                    <SelectValue placeholder="Select artist" />
                  </SelectTrigger>
                  <SelectContent>
                    {staffMembers.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        {m.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field label="Date" id="date">
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-matte-black/35" strokeWidth={1.5} />
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="pl-11"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
              </Field>

              <Field label="Time">
                {loadingSlots ? (
                  <p className="text-sm text-matte-black/45">Loading availability…</p>
                ) : (
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {slots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => slot.available && setSlotId(slot.id)}
                        className={cn(
                          "rounded-2xl border py-2.5 text-sm transition-luxury",
                          !slot.available && "cursor-not-allowed opacity-35 line-through",
                          slot.available &&
                            slotId === slot.id &&
                            "border-camel bg-camel/10 text-camel",
                          slot.available &&
                            slotId !== slot.id &&
                            "border-matte-black/10 hover:border-camel/40"
                        )}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                )}
              </Field>
            </div>

            <div className="space-y-6 p-6 md:p-10">
              <p className="text-[10px] uppercase tracking-[0.2em] text-matte-black/45">
                Your details
              </p>
              <Field label="Full name" id="name">
                <Input id="name" name="name" required />
              </Field>
              <Field label="Email" id="email">
                <Input id="email" name="email" type="email" required />
              </Field>
              <Field label="Phone" id="phone">
                <Input id="phone" name="phone" type="tel" />
              </Field>
              <Field label="Notes" id="notes">
                <Textarea id="notes" name="notes" placeholder="Preferences, allergies…" />
              </Field>

              <div className="rounded-2xl border border-matte-black/8 bg-greige/30 p-4 space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-matte-black/45">Cancellation policy</p>
                <p className="text-xs leading-relaxed text-matte-black/60">
                  Please give us at least <strong className="text-matte-black/80">24 hours notice</strong> if
                  you need to cancel or reschedule. Late cancellations or no-shows
                  may be subject to a fee on future bookings.
                </p>
              </div>

              <LuxuryButton
                type="submit"
                disabled={!canSubmit}
                className="w-full justify-center"
              >
                {submitting ? "Sending…" : "Request appointment"}
              </LuxuryButton>
            </div>
          </div>
        </BezelCard>
      </form>

      <BookingConfirmationModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        confirmation={confirmation}
      />
    </Section>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
