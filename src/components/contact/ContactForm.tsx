"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 md:p-10 text-center rtl-shadow">
        <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center mx-auto mb-5">
          <Icon name="check_circle" className="text-primary text-4xl" />
        </div>
        <h2 className="text-xl font-bold text-on-surface mb-2">
          پیام شما ثبت شد
        </h2>
        <p className="text-on-surface-variant leading-relaxed">
          کارشناسان ما در اسرع وقت با شما تماس خواهند گرفت.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 rtl-shadow">
      <h2 className="text-xl font-bold text-on-surface mb-2">ارسال پیام</h2>
      <p className="text-sm text-on-surface-variant mb-6">
        فرم زیر را تکمیل کنید تا در کوتاه‌ترین زمان پاسخ دهیم.
      </p>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label htmlFor="contact-name" className="block text-sm font-medium text-on-surface ms-1">
            نام و نام خانوادگی
          </label>
          <div className="relative group">
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="نام خود را وارد کنید"
              className="auth-input auth-input--icon-start"
            />
            <Icon name="person" className="auth-input-icon auth-input-icon--start" />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-email" className="block text-sm font-medium text-on-surface ms-1">
            ایمیل
          </label>
          <div className="relative group">
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="example@mail.com"
              className="auth-input auth-input--icon-start"
            />
            <Icon name="alternate_email" className="auth-input-icon auth-input-icon--start" />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-subject" className="block text-sm font-medium text-on-surface ms-1">
            موضوع
          </label>
          <div className="relative group">
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              placeholder="موضوع پیام خود را بنویسید"
              className="auth-input auth-input--icon-start"
            />
            <Icon name="subject" className="auth-input-icon auth-input-icon--start" />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-message" className="block text-sm font-medium text-on-surface ms-1">
            پیام
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="متن پیام خود را اینجا بنویسید..."
            className="auth-input resize-none min-h-[140px]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-on-primary py-3.5 rounded-xl text-base font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-2"
        >
          <span>ارسال پیام</span>
          <Icon name="send" size={20} />
        </button>
      </form>
    </div>
  );
}
