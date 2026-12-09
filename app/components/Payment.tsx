"use client";

import { useState } from "react";
import { payment } from "../content";
import { Icon } from "./Icon";

export function Payment() {
  const [copied, setCopied] = useState(false);

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(payment.bank.accountRaw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="section signup" id="dolacz" aria-labelledby="join-h">
      <div className="wrap">
        <div className="signup__panel grid">
          <div className="span-6 signup__info">
            <p className="signup__badge">
              <Icon name="calendar" size={15} />
              <span>{payment.badge}</span>
            </p>
            <div className="section-head">
              <h2 id="join-h">{payment.heading}</h2>
              <p>{payment.sub}</p>
            </div>
            <ol className="steps">
              {payment.steps.map((step) => (
                <li className="steps__item" key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <ul className="signup__perks">
              {payment.notes.map((note) => (
                <li key={note}>
                  <span className="signup__check" aria-hidden="true">
                    <Icon name="check" size={14} strokeWidth={2.2} />
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="span-6 start-7 signup__form-col">
            <div className="reg-card bank-card">
              <h3 className="bank-card__title">Dane do przelewu</h3>
              <dl className="bank-card__rows">
                <div className="bank-card__row">
                  <dt>Odbiorca</dt>
                  <dd>{payment.bank.recipient}</dd>
                </div>
                <div className="bank-card__row">
                  <dt>Adres</dt>
                  <dd>{payment.bank.address}</dd>
                </div>
                <div className="bank-card__row">
                  <dt>NIP</dt>
                  <dd>{payment.bank.nip}</dd>
                </div>
                <div className="bank-card__row">
                  <dt>Bank</dt>
                  <dd>{payment.bank.bankName}</dd>
                </div>
                <div className="bank-card__row">
                  <dt>Numer konta</dt>
                  <dd>
                    <span className="bank-card__account">
                      {payment.bank.account}
                    </span>
                    <button
                      type="button"
                      className="bank-card__copy"
                      onClick={copyAccount}
                    >
                      {copied ? "Skopiowano" : "Kopiuj"}
                    </button>
                  </dd>
                </div>
                <div className="bank-card__row">
                  <dt>Tytuł przelewu</dt>
                  <dd>{payment.bank.titleTemplate}</dd>
                </div>
              </dl>
              <p className="bank-card__note">{payment.prices}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
