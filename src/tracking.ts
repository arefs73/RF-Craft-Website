/**
 * Analytics events for Google Tag Manager. Nothing is recorded before the visitor accepts cookies.
 * Never put anything a visitor typed (name, phone, e-mail, message) in an event.
 */
type EventName =
  | 'ui_click'
  | 'contact_click'
  | 'section_view'
  | 'service_select'
  | 'compare_slider'
  | 'generate_lead'
  | 'form_error';

interface EventParams {
  click_text?: string;
  click_section?: string;
  contact_method?: string;
  service_id?: string;
  section_name?: string;
}

let started = false;

export function track(event: EventName, params: EventParams = {}): void {
  if (!started) return;
  window.dataLayer?.push({
    // Every key is sent each time, so GTM does not reuse a value from an earlier event.
    click_text: undefined,
    click_section: undefined,
    contact_method: undefined,
    service_id: undefined,
    section_name: undefined,
    ...params,
    site_language: document.documentElement.lang,
    event,
  });
}

function sectionOf(el: Element): string {
  if (el.closest('[role="dialog"], dialog')) return 'dialog';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  return el.closest('section[id]:not([id^="service-details-"])')?.id ?? 'other';
}

function serviceOf(el: Element): string | undefined {
  const card = el.closest('[id^="service-card-"], [id^="service-details-"]');
  return card?.id.replace(/^service-(card|details)-/, '');
}

function contactMethod(href: string): string | null {
  if (href.startsWith('tel:')) return 'phone';
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('https://wa.me/')) return 'whatsapp';
  if (href.startsWith('https://t.me/')) return 'telegram';
  return null;
}

function onClick(e: MouseEvent): void {
  const el = (e.target as Element).closest('a, button');
  if (!el) return;
  const section = sectionOf(el);
  const contact = (el.getAttribute('data-contact') ?? contactMethod(el.getAttribute('href') ?? '')) || null;
  if (contact) {
    track('contact_click', { contact_method: contact, click_section: section });
    return;
  }
  const label = el.getAttribute('aria-label') || (el as HTMLElement).innerText || '';
  track('ui_click', {
    click_text: label.replace(/\s+/g, ' ').trim().slice(0, 100),
    click_section: section,
    service_id: serviceOf(el),
  });
}

/** Starts the click, section and slider tracking. Call once, after consent. */
export function startTracking(): void {
  if (started) return;
  started = true;

  // Capture phase: the click is read before React changes the button text.
  document.addEventListener('click', onClick, true);

  let sliderUsed = false;
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (sliderUsed || !(e.target as Element).closest('#before-after .cursor-ew-resize')) return;
      sliderUsed = true;
      track('compare_slider', { click_section: 'examples' });
    },
    true,
  );

  // A section counts as seen when it reaches the middle of the screen, once per visit.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        track('section_view', { section_name: entry.target.id });
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  document
    .querySelectorAll('#home, #services, #examples, #why-us, #reviews, #contact')
    .forEach((section) => observer.observe(section));
}
