import { Button, Heading, Modal, Text } from "@racional/ui";
import { DocumentLink } from "@/modules/onboarding/components/legal-step/document-link";
import {
  BOOST_COPY,
  BOOST_IMAGE,
  BOOST_MODAL,
  BOOST_MODAL_DESCRIPTION,
  BOOST_TITLE,
  type BoostModalState,
} from "@/modules/stocks-boost/constants/stocks-boost";

export interface BoostModalProps {
  state: BoostModalState;
  termsUrl: string | undefined;
  risksUrl: string | undefined;
  learnMoreUrl: string | undefined;
  confirming?: "idle" | "loading";
  onConfirm: () => void;
  onDismiss: () => void;
}

export function BoostModal({
  state,
  termsUrl,
  risksUrl,
  learnMoreUrl,
  confirming = "idle",
  onConfirm,
  onDismiss,
}: BoostModalProps) {
  return (
    <Modal
      open={state === BOOST_MODAL.OPEN}
      onOpenChange={(next) => {
        if (!next) onDismiss();
      }}
      title={BOOST_TITLE}
      heading="hidden"
    >
      <div className="flex flex-col items-center gap-4 px-6 pb-6 text-center">
        <img src={BOOST_IMAGE} alt="" className="size-30 object-contain" />
        <Heading as="h2" size="small">
          {BOOST_TITLE}
        </Heading>
        <Text size="small" variant="secondary">
          {BOOST_MODAL_DESCRIPTION}
        </Text>
        <Text size="xsmall" variant="secondary">
          {BOOST_COPY.footerPrefix}
          <DocumentLink href={termsUrl}>{BOOST_COPY.terms}</DocumentLink>
          {BOOST_COPY.footerMiddle}
          <DocumentLink href={risksUrl}>{BOOST_COPY.risks}</DocumentLink>.
        </Text>
        <div className="flex w-full flex-col gap-2 pt-2">
          <Button width="full" state={confirming} onClick={onConfirm}>
            {BOOST_COPY.confirm}
          </Button>
          {learnMoreUrl ? (
            <Button
              variant="plain"
              width="full"
              render={<a href={learnMoreUrl} target="_blank" rel="noreferrer" />}
            >
              {BOOST_COPY.learnMore}
            </Button>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
