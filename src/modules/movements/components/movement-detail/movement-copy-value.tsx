import { IconButton, Text } from "@racional/ui";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { MOVEMENT_DETAIL_COPY } from "@/modules/movements/constants/movements";

export function MovementCopyValue({ title, value }: { title: string; value: string }) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <span className="flex items-center gap-1">
      <Text as="span" size="small" variant="secondary">
        {value}
      </Text>
      <IconButton
        variant="soft"
        size="sm"
        icon={copied ? "check" : "copy"}
        iconSize="sm"
        aria-label={`${MOVEMENT_DETAIL_COPY.copyValue} ${title}`}
        onClick={() => void copy(value)}
      />
    </span>
  );
}
