'use client';

import { useRef, useState } from 'react';

const DONE = 'Thanks. The next notes go out on the first Friday of the month.';
const INVALID = 'Please enter an email address we can write to.';

/** The route notes form: an empty or invalid email shows the invalid line, a valid one the thanks line. */
export default function FootForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  return (
    <form ref={formRef} data-8b-placeholder="form" className="foot-form" action="#" method="post" onSubmit={event => {
      event.preventDefault();
      const field = fieldRef.current;
      if (!field) return;
      if (!field.checkValidity()) { setMessage(INVALID); field.focus(); return; }
      setMessage(DONE);
      formRef.current?.reset();
    }}>
      <label className="foot-form__label m-text-4" htmlFor="foot-email">Route notes from the shop, once a month</label>
      {" "}
      <div className="foot-form__row">
        <input ref={fieldRef} id="foot-email" className="m-field" type="email" name="email" autoComplete="email" placeholder="Your email address" required />
        {" "}
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Sign up</span>
          <span className="m-btn__disc" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>
      <p className="foot-form__msg m-text-8" role="status" aria-live="polite" data-done={DONE} data-invalid={INVALID}>{message}</p>
    </form>
  );
}
