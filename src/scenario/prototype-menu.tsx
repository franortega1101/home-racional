// Primera pantalla: menú con los tres prototipos. Es un solo archivo; cada opción abre el home del prototipo.
import { Button } from "@racional/ui";
import { goToPrototipo, PROTOTIPO, PROTOTIPO_TITLE, type Prototipo } from "./store";

const OPTIONS: Prototipo[] = [PROTOTIPO.CONTROL, PROTOTIPO.TEST_A, PROTOTIPO.TEST_B];

export function PrototypeMenu() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background-primary p-6">
      {OPTIONS.map((option) => (
        <div key={option} className="w-full max-w-xs">
          <Button variant="secondary" width="full" onClick={() => goToPrototipo(option)}>
            {PROTOTIPO_TITLE[option]}
          </Button>
        </div>
      ))}
    </main>
  );
}
