
import { useRef, useState, type FormEvent } from 'react'
import services from '../data/services'
import { contactForm } from '../data/site'

type Submission =
  | { status: 'idle' | 'pending' | 'error' }
  | { status: 'success'; name: string }

export function ContactForm({ defaultTopic = '' }: { defaultTopic?: string }) {
  const [submission, setSubmission] = useState<Submission>({ status: 'idle' })
  const submitting = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || submission.status === 'success') return

    const body = new URLSearchParams()
    new FormData(event.currentTarget).forEach((value, key) =>
      body.append(key, String(value)),
    )

    submitting.current = true
    setSubmission({ status: 'pending' })

    try {
      const response = await fetch(contactForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })

      if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Contact was not accepted')

      const name = body.get('name') || 'همراه گرامی'
      setSubmission({ status: 'success', name })
    } catch {
      setSubmission({ status: 'error' })
    } finally {
      submitting.current = false
    }
  }

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="scroll-mt-24"
    >
      <div className="card !p-6 sm:!p-8">
        <h2 id="contact-form-heading" className="mb-2 text-2xl font-extrabold">
          با Smart Market در ارتباط باشید
        </h2>

        <p className="mb-6 text-sm leading-7 text-stone-600">
          اگر پرسشی درباره محصولات، خدمات یا همکاری با Smart Market دارید،
          فرم زیر را تکمیل کنید تا درخواست شما بررسی شود.
        </p>

        <form
          name={contactForm.name}
          method="POST"
          action={contactForm.endpoint}
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={submit}
          aria-busy={submission.status === 'pending'}
          onChange={() => {
            if (!submitting.current) setSubmission({ status: 'idle' })
          }}
          className="space-y-5"
        >
          <input type="hidden" name="form-name" value={contactForm.name} />

          <p hidden>
            <label>
              این فیلد را خالی بگذارید
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <fieldset
            disabled={
              submission.status === 'pending' ||
              submission.status === 'success'
            }
            className="space-y-5 disabled:opacity-70"
          >
            <legend className="sr-only">فرم تماس</legend>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="form-label">
                  نام و نام خانوادگی
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="نام خود را وارد کنید"
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="form-label">
                  شماره تماس
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  inputMode="tel"
                  required
                  maxLength={20}
                  placeholder="مثلاً ۰۷۰۱۲۳۴۵۶۷۸"
                  className="form-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="form-label">
                موضوع درخواست
              </label>
              <select
                id="contact-topic"
                name="topic"
                defaultValue={defaultTopic}
                required
                className="form-input"
              >
                <option value="">انتخاب کنید…</option>

                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}

                <option value="رزرو جایگاه تبلیغ">
                  معرفی و تبلیغ کسب‌وکار در سایت
                </option>
                <option value="سایر">سایر موضوعات</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="form-label">
                پیام شما
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={5}
                placeholder="پیام یا درخواست خود را اینجا بنویسید…"
                className="form-input"
              />
            </div>

            <button type="submit" className="action w-full sm:w-auto">
              {submission.status === 'pending'
                ? 'در حال ارسال…'
                : 'ارسال پیام'}
            </button>
          </fieldset>

          <p role="status" className="sr-only">
            {submission.status === 'pending' ? 'در حال ارسال درخواست…' : ''}
          </p>

          {submission.status === 'error' && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm text-red-800"
            >
              متأسفانه ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.
              در پیش‌نمایش محلی، ارسال فرم ممکن است پردازش نشود.
            </p>
          )}

          {submission.status === 'success' && (
            <div className="rounded-xl bg-teal-50 p-4">
              <p role="status" className="text-sm font-medium text-teal-900">
                {submission.name} عزیز، پیام شما دریافت شد. از ارتباط شما
                با Smart Market سپاسگزاریم.
              </p>

              <button
                type="button"
                className="mt-3 text-sm underline"
                onClick={() => setSubmission({ status: 'idle' })}
              >
                ارسال پیام جدید
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
