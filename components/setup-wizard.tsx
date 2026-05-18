"use client";

import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { SETUP_STEPS } from "@/lib/validation/forms";

export function SetupWizard() {
  const [step, setStep] = useState(0);
  const current = SETUP_STEPS[step];

  return (
    <section className="grid gap-5 lg:grid-cols-[260px_1fr]">
      <div className="ssg-panel rounded-lg p-4">
        <div className="space-y-2">
          {SETUP_STEPS.map((item, index) => (
            <button
              key={item}
              type="button"
              onClick={() => setStep(index)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-3 text-left text-sm font-medium transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:translate-y-[1px] ${
                index === step ? "border-emerald-700 bg-emerald-700 text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-200 hover:bg-emerald-50"
              }`}
            >
              {item}
              {index < step ? <CheckCircle className="h-4 w-4" weight="fill" /> : null}
            </button>
          ))}
        </div>
      </div>
      <div className="ssg-panel rounded-lg p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Step {step + 1} of 6</p>
        <h3 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{current}</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2">{renderStep(current)}</div>
        <div className="mt-6 flex justify-between">
          <button type="button" disabled={step === 0} onClick={() => setStep((value) => value - 1)} className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition active:translate-y-[1px] disabled:opacity-40">
            Back
          </button>
          <button type="button" onClick={() => setStep((value) => Math.min(value + 1, SETUP_STEPS.length - 1))} className="rounded-lg bg-slate-950 px-4 py-2 font-medium text-white transition hover:bg-slate-800 active:translate-y-[1px]">
            {step === SETUP_STEPS.length - 1 ? "Finish setup" : "Save and continue"}
          </button>
        </div>
      </div>
    </section>
  );
}

function renderStep(step: (typeof SETUP_STEPS)[number]) {
  if (step === "Studio Profile") {
    return (
      <>
        <Field label="Studio name" defaultValue="Studio Set Go Demo" />
        <Field label="Contact number" defaultValue="9876543210" />
        <Field label="City" defaultValue="Hyderabad" />
        <Field label="State" defaultValue="Telangana" />
      </>
    );
  }

  if (step === "Programs") {
    return (
      <>
        <Field label="Program category" defaultValue="Dance" />
        <Field label="Program name" defaultValue="Contemporary Dance" />
      </>
    );
  }

  if (step === "Batches") {
    return (
      <>
        <Field label="Batch name" defaultValue="Evening Juniors" />
        <Field label="Capacity" defaultValue="24" />
        <Field label="Enrollment model" defaultValue="Batch Model" />
        <Field label="Fee cycle" defaultValue="Four weeks" />
      </>
    );
  }

  if (step === "UPI & QR") {
    return (
      <>
        <Field label="UPI ID" defaultValue="studiosetgo@upi" />
        <Field label="QR image URL" defaultValue="" />
      </>
    );
  }

  if (step === "First Reminder") {
    return (
      <label className="md:col-span-2">
        <span className="text-sm font-medium text-slate-800">Default reminder message</span>
        <textarea className="ssg-focus mt-2 min-h-36 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900" defaultValue="Hi {{name}}, your fee for {{batch}} is due on {{due_date}}. You can pay via UPI: {{upi_id}}." />
        <span className="mt-2 block text-xs text-slate-500">Variables stay visible so owners can safely edit without breaking reminders.</span>
      </label>
    );
  }

  return <p className="md:col-span-2 rounded-lg border border-slate-200 bg-slate-50 p-4 leading-7 text-slate-700">Review studio details, programs, batches, payment settings, and reminder copy before opening the owner dashboard.</p>;
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <label>
      <span className="text-sm font-medium text-slate-800">{label}</span>
      <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900" defaultValue={defaultValue} />
      <span className="mt-1.5 block text-xs text-slate-500">Owner editable during setup.</span>
    </label>
  );
}
