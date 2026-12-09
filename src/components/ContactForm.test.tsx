import { readFileSync } from 'node:fs'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ContactForm } from './ContactForm'
import { contactForm } from '../data/site'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

async function fillForm() {
  render(<ContactForm />)
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('نام و نام خانوادگی'), 'سارا محمدی')
  await user.type(screen.getByLabelText('شماره موبایل'), '09123456789')
  await user.selectOptions(screen.getByLabelText('موضوع درخواست'), 'سئو و بازاریابی محتوایی')
  await user.type(
    screen.getByLabelText(/درباره کسب‌وکار/),
    'فروشگاه اینترنتی پوشاک دارم و می‌خواهم فروش را بیشتر کنم.',
  )
  return user
}

describe('فرم تماس', () => {
  it('درخواست را با زمینه فارسی ارسال و موفقیت را اعلام می‌کند', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response('Accepted'))
    vi.stubGlobal('fetch', fetch)
    const user = await fillForm()
    await user.click(screen.getByRole('button', { name: 'ارسال درخواست مشاوره' }))
    await screen.findByText(/درخواست شما دریافت شد/)
    expect(fetch).toHaveBeenCalledTimes(1)
    const [url, init] = fetch.mock.calls[0]
    expect(url).toBe(contactForm.endpoint)
    expect(init.method).toBe('POST')
    expect(init.headers['Content-Type']).toBe('application/x-www-form-urlencoded')
    expect(Object.fromEntries(new URLSearchParams(init.body))).toEqual({
      'form-name': 'contact',
      'bot-field': '',
      name: 'سارا محمدی',
      phone: '09123456789',
      topic: 'سئو و بازاریابی محتوایی',
      message: 'فروشگاه اینترنتی پوشاک دارم و می‌خواهم فروش را بیشتر کنم.',
    })
    expect(screen.getByRole('group').hasAttribute('disabled')).toBe(true)
    await user.click(screen.getByRole('button', { name: 'ارسال درخواست جدید' }))
    expect(screen.getByRole('group').hasAttribute('disabled')).toBe(false)
  })

  it.each([400, 500])('بعد از خطای %s اطلاعات حفظ و تلاش مجدد ممکن است', async (status) => {
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(new Response('', { status }))
      .mockResolvedValueOnce(new Response('Accepted'))
    vi.stubGlobal('fetch', fetch)
    const user = await fillForm()
    await user.click(screen.getByRole('button', { name: 'ارسال درخواست مشاوره' }))
    await screen.findByRole('alert')
    expect((screen.getByLabelText('نام و نام خانوادگی') as HTMLInputElement).value).toBe('سارا محمدی')
    expect(screen.queryByText(/درخواست شما دریافت شد/)).toBeNull()
    await user.click(screen.getByRole('button', { name: 'ارسال درخواست مشاوره' }))
    await screen.findByText(/درخواست شما دریافت شد/)
  })

  it('خطای شبکه را نگه می‌دارد و اجازه تلاش مجدد می‌دهد', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValueOnce(new TypeError('Offline')).mockResolvedValueOnce(new Response('Accepted')),
    )
    const user = await fillForm()
    await user.click(screen.getByRole('button', { name: 'ارسال درخواست مشاوره' }))
    await screen.findByRole('alert')
    await user.click(screen.getByRole('button', { name: 'ارسال درخواست مشاوره' }))
    await screen.findByText(/درخواست شما دریافت شد/)
  })

  it('ارسال تکراری هم‌زمان را مسدود و فیلدها را غیرفعال می‌کند', async () => {
    let resolve!: (response: Response) => void
    const fetch = vi.fn().mockReturnValue(new Promise<Response>((done) => { resolve = done }))
    vi.stubGlobal('fetch', fetch)
    await fillForm()
    const form = screen.getByRole('button', { name: 'ارسال درخواست مشاوره' }).closest('form')!
    act(() => {
      fireEvent.submit(form)
      fireEvent.submit(form)
    })
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(form.getAttribute('aria-busy')).toBe('true')
    expect(screen.getByRole('button', { name: 'در حال ارسال…' })).toBeTruthy()
    await act(async () => resolve(new Response('Accepted')))
    expect(screen.getByText(/درخواست شما دریافت شد/)).toBeTruthy()
  })

  it('پاسخ HTML ثبت‌نام را موفقیت حساب نمی‌کند', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(readFileSync('public/__forms.html', 'utf8'))))
    const user = await fillForm()
    await user.click(screen.getByRole('button', { name: 'ارسال درخواست مشاوره' }))
    await screen.findByRole('alert')
    expect(screen.queryByText(/درخواست شما دریافت شد/)).toBeNull()
  })

  it('نام‌ها و فیلدها با ثبت‌نام استاتیک Netlify هماهنگ است', () => {
    const { container } = render(<ContactForm />)
    const form = container.querySelector('form')!
    const registration = new DOMParser()
      .parseFromString(readFileSync('public/__forms.html', 'utf8'), 'text/html')
      .querySelector('form')!
    for (const attribute of ['name', 'method', 'data-netlify', 'netlify-honeypot'])
      expect(form.getAttribute(attribute)).toBe(registration.getAttribute(attribute))
    const names = (element: Element) =>
      [...element.querySelectorAll('[name]')].map((field) => field.getAttribute('name')).sort()
    expect(names(form)).toEqual(names(registration))
    expect(form.querySelector('[name="form-name"]')?.getAttribute('value')).toBe(registration.getAttribute('name'))
  })
})
