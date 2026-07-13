"use client";

import AISidebar from "./AISidebar";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AIAssistant({
  open,
  onClose,
}: Props) {
  return (
    <AISidebar
      open={open}
      onClose={onClose}
    />
  );
}