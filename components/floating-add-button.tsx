"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { AddEntryModal } from "./add-entry-modal";

interface FloatingAddButtonProps {
  onEntryAdded?: () => void;
}

export function FloatingAddButton({ onEntryAdded }: FloatingAddButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        className="fixed bottom-20 right-4 md:bottom-4 md:right-4 h-14 w-14 rounded-full shadow-lg z-40"
        onClick={() => setOpen(true)}
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>
      <AddEntryModal open={open} onOpenChange={setOpen} onSuccess={onEntryAdded} />
    </>
  );
}

