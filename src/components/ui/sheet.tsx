"use client";

import * as React from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const Sheet = Dialog.Root;
const SheetTrigger = Dialog.Trigger;
const SheetTitle = Dialog.Title;

function SheetContent({
  className,
  children,
  closeLabel,
  ...props
}: React.ComponentProps<typeof Dialog.Content> & { closeLabel: string }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="sheet-overlay fixed inset-0 z-50 bg-ink/45" />
      <Dialog.Content
        aria-describedby={undefined}
        className={cn(
          "sheet-panel fixed inset-y-0 right-0 z-50 flex w-[min(22rem,88vw)] flex-col overflow-y-auto bg-background p-6 shadow-xl",
          className,
        )}
        {...props}
      >
        {children}
        <Dialog.Close className="absolute right-3 top-3 grid size-11 place-items-center rounded-md text-primary hover:bg-primary/5">
          <X className="size-5" aria-hidden />
          <span className="sr-only">{closeLabel}</span>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export { Sheet, SheetTrigger, SheetContent, SheetTitle };
