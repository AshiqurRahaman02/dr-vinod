import { createContext, useContext, useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { BookingForm } from "@/components/booking-form";
import { doctorContent } from "@/lib/doctor-content";

type BookingCtx = { open: () => void };
const BookingContext = createContext<BookingCtx | null>(null);

export const useBooking = () => {
  const c = useContext(BookingContext);
  if (!c) {
    return { open: () => {} };
  }
  return c;
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  return (
    <BookingContext.Provider value={{ open: () => setOpen(true) }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              {doctorContent.bookingDialog.title}
            </DialogTitle>
            <DialogDescription>{doctorContent.bookingDialog.description}</DialogDescription>
          </DialogHeader>
          <BookingForm onDone={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </BookingContext.Provider>
  );
}
