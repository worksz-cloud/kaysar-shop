import React from "react";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

/**
 * QR code SVG stylisé (sans redirection vers un numéro) conforme au design suisse.
 */
function WhatsAppQrSvg() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-36 h-36 bg-white p-2 rounded-sm border border-outline-variant"
      role="img"
      aria-label="QR Code WhatsApp Kaysar Shop"
    >
      <rect x="8" y="8" width="28" height="28" fill="none" stroke="#05345C" strokeWidth="6" />
      <rect x="16" y="16" width="12" height="12" fill="#1D4ED8" />

      <rect x="84" y="8" width="28" height="28" fill="none" stroke="#05345C" strokeWidth="6" />
      <rect x="92" y="16" width="12" height="12" fill="#1D4ED8" />

      <rect x="8" y="84" width="28" height="28" fill="none" stroke="#05345C" strokeWidth="6" />
      <rect x="16" y="92" width="12" height="12" fill="#1D4ED8" />

      <rect x="46" y="10" width="8" height="8" fill="#05345C" />
      <rect x="62" y="10" width="8" height="8" fill="#05345C" />
      <rect x="46" y="26" width="16" height="8" fill="#1D4ED8" />
      <rect x="70" y="26" width="6" height="8" fill="#05345C" />

      <rect x="10" y="46" width="8" height="16" fill="#05345C" />
      <rect x="26" y="46" width="8" height="8" fill="#1D4ED8" />
      <rect x="26" y="62" width="8" height="14" fill="#05345C" />

      <rect x="46" y="46" width="28" height="28" rx="4" fill="#1D4ED8" />
      <path
        d="M60 52c-4.4 0-8 3.3-8 7.4 0 1.6.6 3.1 1.5 4.3L52.5 68l4.5-1c1 .3 2 .4 3 .4 4.4 0 8-3.3 8-7.4S64.4 52 60 52z"
        fill="#FFFFFF"
      />

      <rect x="84" y="46" width="8" height="12" fill="#05345C" />
      <rect x="100" y="46" width="12" height="8" fill="#05345C" />
      <rect x="92" y="62" width="12" height="12" fill="#1D4ED8" />

      <rect x="46" y="84" width="12" height="8" fill="#05345C" />
      <rect x="66" y="84" width="10" height="8" fill="#1D4ED8" />
      <rect x="84" y="84" width="8" height="8" fill="#05345C" />
      <rect x="100" y="84" width="12" height="12" fill="#05345C" />
      <rect x="46" y="100" width="8" height="12" fill="#1D4ED8" />
      <rect x="62" y="100" width="16" height="12" fill="#05345C" />
      <rect x="86" y="102" width="16" height="10" fill="#1D4ED8" />
    </svg>
  );
}

/**
 * Section présentant les 3 étapes de commande en storyline connectée (1 → 2 → 3) et le QR Code WhatsApp.
 */
function OrderStepsSection({ copy, onOpenWhatsApp }) {
  return (
    <section
      id="etapes"
      className="border-b border-outline-variant bg-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <span
            className="font-mono text-label-sm text-primary"
            data-design-text-token="label-sm"
          >
            {copy.eyebrow}
          </span>
          <h2
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
            data-design-text-token="headline-lg"
          >
            {copy.title}
          </h2>
          <p
            className="font-body text-body-md md:text-body-lg text-on-surface-variant"
            data-design-text-token="body-lg"
          >
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Storyline 1 - 2 - 3 */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <ol className="relative grid grid-cols-1 md:grid-cols-3 gap-gutter-lg md:gap-gutter-md">
              {/* Ligne horizontale de connexion sur desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-5 left-10 right-10 h-0.5 bg-outline-variant"
              />

              {copy.steps.map((step, index) => {
                const stepNumber = index + 1;
                const isLast = index === copy.steps.length - 1;

                return (
                  <li
                    key={step.number}
                    className="relative flex md:flex-col items-start gap-gutter-md"
                  >
                    {/* Ligne verticale sur mobile entre les étapes */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="md:hidden absolute top-10 bottom-[-24px] start-5 w-0.5 bg-outline-variant"
                      />
                    )}

                    {/* Pastille numérotée 1, 2, 3 */}
                    <div className="relative z-10 flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-primary text-on-primary border-2 border-surface font-mono text-title-md tabular-nums">
                      {stepNumber}
                    </div>

                    {/* Carte étape */}
                    <div className="flex-1 w-full flex flex-col gap-gutter-sm p-gutter-md rounded-md border border-outline-variant bg-surface-container-low">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span
                          className="font-mono text-label-sm text-primary"
                          data-design-text-token="label-sm"
                        >
                          0{stepNumber}
                        </span>
                        <span className="material-symbols-outlined text-primary">
                          {step.icon}
                        </span>
                      </div>
                      <h3
                        className="font-title text-title-lg text-on-surface"
                        data-design-text-token="title-lg"
                      >
                        {step.title}
                      </h3>
                      <p
                        className="font-body text-body-md text-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Carte QR Code WhatsApp */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-gutter-md p-gutter-md md:p-gutter-lg rounded-md border border-outline-variant bg-surface-container">
            <div className="flex flex-col gap-gutter-sm items-start">
              <Badge variant="secondary">{copy.qrCard.badge}</Badge>
              <h3
                className="font-title text-title-lg text-on-surface"
                data-design-text-token="title-lg"
              >
                {copy.qrCard.title}
              </h3>
              <p
                className="font-body text-body-md text-on-surface-variant"
                data-design-text-token="body-md"
              >
                {copy.qrCard.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onOpenWhatsApp(null)}
                className="rounded-sm focus:outline-none focus:ring-2 focus:ring-primary transition-transform duration-state-change hover:scale-[1.02]"
                aria-label={copy.qrCard.buttonLabel}
              >
                <WhatsAppQrSvg />
              </button>

              <div className="w-full flex flex-col gap-gutter-xs">
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => onOpenWhatsApp(null)}
                >
                  <span className="material-symbols-outlined">qr_code_2</span>
                  <span>{copy.qrCard.buttonLabel}</span>
                </Button>
                <span
                  className="font-mono text-label-sm text-on-surface-variant text-center"
                  data-design-text-token="label-sm"
                >
                  {copy.qrCard.note}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderStepsSection;
