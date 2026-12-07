import { Text } from "@racional/ui";

interface MovementEducationalTextProps {
  text: string;
  linkText?: string;
  linkUrl?: string;
}

export function MovementEducationalText({
  text,
  linkText,
  linkUrl,
}: MovementEducationalTextProps) {
  return (
    <Text size="small" variant="secondary">
      {text}
      {linkUrl && linkText ? (
        <>
          {" "}
          <a href={linkUrl} target="_blank" rel="noreferrer">
            <Text as="span" size="small" variant="info">
              {linkText}
            </Text>
          </a>
        </>
      ) : null}
    </Text>
  );
}
