import type { FallbackProps } from "react-error-boundary";
import { Button, Heading, Layout, Text } from "@racional/ui";
import { HOME_ERROR_COPY } from "@/modules/home/constants/home-state";

export function HomeError({ resetErrorBoundary }: FallbackProps) {
  return (
    <Layout.Main>
      <Layout.Content>
        <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 pt-6">
          <Heading as="h1">
            {HOME_ERROR_COPY.title}
          </Heading>
          <Text variant="secondary">{HOME_ERROR_COPY.description}</Text>
          <Button size="small" onClick={resetErrorBoundary}>
            {HOME_ERROR_COPY.retry}
          </Button>
        </div>
      </Layout.Content>
    </Layout.Main>
  );
}
