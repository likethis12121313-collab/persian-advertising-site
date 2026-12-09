import { useRef, useState, type FormEvent } from 'react'
import services from '../data/services'
import { contactForm } from '../data/site'

type Submission = { status: 'idle' | 'pending' | 'error' } | { status: 'success'; name: string }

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
    <section id="contact-form" aria-labelledby="contact-form-heading" className="scroll-mt-24">
      <div className="card !p-6 sm:!p-8">
        <h2 id="contact-form-heading" className="text-2xl font-extrabold mb-2">
          درخواست مشاوره رایگان
        </h2>
        <p className="mb-6 text-sm leading-7 text-stone-600">
          فرم زیر را پر کنید تا ظرف یک روز کاری با شما تماس بگیریم. این فرم فقط برای مشاوره است و هیچ هزینه‌ای ندارد.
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
            disabled={submission.status === 'pending' || submission.status === 'success'}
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
                  placeholder="مثلاً سارا محمدی"
                  className="form-input"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="form-label">
                  شماره موبایل
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  inputMode="tel"
                  required
                  maxLength={20}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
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
                <option value="رزرو جایگاه تبلیغ">رزرو جایگاه تبلیغ در سایت</option>
                <option value="سایر">سایر موضوعات</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-message" className="form-label">
                درباره کسب‌وکار و هدفتان بنویسید
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={5}
                placeholder="مثلاً: فروشگاه اینترنتی پوشاک دارم و می‌خواهم فروش آخر فصل را سه برابر کنم…"
                className="form-input"
              />
            </div>
            <button type="submit" className="action w-full sm:w-auto">
              {submission.status === 'pending' ? 'در حال ارسال…' : 'ارسال درخواست مشاوره'}
            </button>
          </fieldset>
          <p role="status" className="sr-only">
            {submission.status === 'pending' ? 'در حال ارسال درخواست…' : ''}
          </p>
          {submission.status === 'error' && (
            <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
              متأسفانه ارسال انجام نشد و اطلاعات شما حفظ شده است؛ لطفاً دوباره تلاش کنید. در پیش‌نمایش محلی، ارسال فرم پردازش نمی‌شود.
            </p>
          )}
          {submission.status === 'success' && (
            <div className="rounded-xl bg-teal-50 p-4">
              <p role="status" className="text-sm font-medium text-teal-900">
                {submission.name} عزیز، درخواست شما دریافت شد! به‌زودی با شما تماس می‌گیریم.
              </p>
              <button
                type="button"
                className="mt-3 text-sm underline"
                onClick={() => setSubmission({ status: 'idle' })}
              >
                ارسال درخواست جدید
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
