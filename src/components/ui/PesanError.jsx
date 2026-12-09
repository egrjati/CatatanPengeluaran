import { CircleAlert } from "lucide-react";

// Slot pesan error dengan tinggi tetap, supaya form tidak bergeser
function PesanError({ pesan }) {
  return (
    <div className="flex h-9 items-center">
      {pesan && (
        <p
          role="alert"
          className="flex items-start gap-1.5 text-xs leading-4 text-red-600"
        >
          <CircleAlert className="size-3.5 shrink-0" aria-hidden />
          <span className="line-clamp-2">{pesan}</span>
        </p>
      )}
    </div>
  );
}
export default PesanError;
