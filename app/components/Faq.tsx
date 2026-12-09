"use client";

import { useState } from "react";
import { faq } from "../content";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap grid">
        <div className="span-5 faq__aside">
          <div className="section-head">
            <h2 id="faq-h">{faq.heading}</h2>
            <p>{faq.sub}</p>
          </div>
        </div>
        <div className="span-6 start-7">
          <div className="faq">
            {faq.items.map((item) => {
              const open = openId === item.id;
              return (
                <div
                  className="faq__item"
                  data-open={open ? "true" : "false"}
                  key={item.id}
                >
                  <h3 className="faq__heading">
                    <button
                      type="button"
                      id={`faq-btn-${item.id}`}
                      className="faq__trigger"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(open ? null : item.id)}
                    >
                      <span className="faq__question">{item.question}</span>
                      <span className="faq__icon" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className="faq__panel"
                    aria-hidden={!open}
                  >
                    <div className="faq__panel-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
