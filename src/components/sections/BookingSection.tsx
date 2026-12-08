import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { BRANCHES, getBranchById } from '../../data/brand';
import { ADD_ON_ITEMS, SERVICE_CATEGORIES } from '../../data/services';
import { STYLISTS } from '../../data/stylists';
import { submitBookingRequest } from '../../lib/bookingAdapter';
import { EASE_OUT_EXPO } from '../../lib/motion';
import {
  getTodayIsoDate,
  parseBookingParams,
  validateBookingRequest,
} from '../../lib/validation';
import type {
  BookingConfirmation,
  BookingFieldErrors,
  BookingRequest,
  BranchId,
  StylistSlug,
} from '../../types/domain';
import { BranchSwitcher } from '../ui/BranchSwitcher';
import { Button } from '../ui/Button';
import { SectionChip } from '../ui/SectionChip';

interface BookingSectionProps {
  sectionIndex?: string;
  surface?: 'base' | 'alt';
  defaultStylistSlug?: StylistSlug;
}

/**
 * Exact mirror of Scissor's Booking section:
 * Equal 50/50 split — Left Dark Indigo Info Panel (with 2x2 Studio Details grid +
 * Nigeria Branch Switcher) beside Right Light Form Panel.
 */
export function BookingSection({
  sectionIndex = '11',
  surface = 'alt',
  defaultStylistSlug,
}: BookingSectionProps) {
  const location = useLocation();
  const minDate = getTodayIsoDate();

  const [form, setForm] = useState<BookingRequest>({
    name: '',
    phone: '',
    branchId: 'lagos',
    preferredDate: '',
    serviceId: '',
    stylistSlug: defaultStylistSlug ?? '',
    notes: '',
  });
  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [prefillFlash, setPrefillFlash] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const branchRef = useRef<HTMLSelectElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (defaultStylistSlug) {
      setForm((prev) => ({ ...prev, stylistSlug: defaultStylistSlug }));
    }
  }, [defaultStylistSlug]);

  useEffect(() => {
    const parsed = parseBookingParams(location.search);
    if (!parsed.branchId && !parsed.serviceId && !parsed.stylistSlug) return;

    setConfirmation(null);
    setForm((prev) => ({
      ...prev,
      branchId: parsed.branchId ?? prev.branchId,
      serviceId: parsed.serviceId ?? prev.serviceId,
      stylistSlug: parsed.stylistSlug ?? prev.stylistSlug,
    }));
    setPrefillFlash(true);
    const timer = window.setTimeout(() => setPrefillFlash(false), 1200);
    return () => window.clearTimeout(timer);
  }, [location.search]);

  const activeBranch = getBranchById(form.branchId);
  const bgClass = surface === 'alt' ? 'bg-hs-surface-alt' : 'bg-hs-surface';

  const handleBranchChange = (branchId: BranchId) => {
    setForm((prev) => ({ ...prev, branchId }));
    if (errors.branchId) {
      setErrors((prev) => ({ ...prev, branchId: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);

    const validationErrors = validateBookingRequest(form);
    setErrors(validationErrors);

    const firstKey = Object.keys(validationErrors)[0] as
      | keyof BookingFieldErrors
      | undefined;

    if (firstKey) {
      const refMap = {
        name: nameRef,
        phone: phoneRef,
        branchId: branchRef,
        preferredDate: dateRef,
        serviceId: serviceRef,
      };
      refMap[firstKey]?.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const receipt = await submitBookingRequest(form);
      setConfirmation(receipt);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setHasAttemptedSubmit(false);
    setErrors({});
    setForm({
      name: '',
      phone: '',
      branchId: form.branchId,
      preferredDate: '',
      serviceId: '',
      stylistSlug: defaultStylistSlug ?? '',
      notes: '',
    });
  };

  const inputBase =
    'h-12 w-full rounded-[2px] border bg-hs-surface-pure px-3.5 text-[15px] text-hs-indigo placeholder:text-hs-muted/70 transition-colors focus:border-hs-indigo focus:outline-none';

  return (
    <section id="booking" className={`hs-band-major ${bgClass}`}>
      <div className="hs-outer">
        {/* Mobile (<810px): stacked gap 20px; Tablet (810-1199px): stacked gap 24px; Desktop (>=1200px): 50/50 split */}
        <div className="grid grid-cols-1 gap-5 tablet:gap-6 desktop:grid-cols-2 desktop:gap-8">
          {/* Left Panel: Dark Indigo Info Panel with 2x2 Studio Details Grid */}
          <div className="on-dark flex flex-col justify-between gap-8 rounded-[4px] bg-hs-indigo px-4 py-6 text-hs-surface tablet:p-8 desktop:gap-10 desktop:p-10">
            <div className="space-y-6">
              <SectionChip index={sectionIndex} label="Booking" tone="on-dark" />
              <div className="space-y-3">
                <h2 className="type-h2 text-white">Reserve your chair.</h2>
                <p className="type-lead max-w-[440px] text-hs-muted-light">
                  Book your in-salon slot or ask about home service. Our front desk confirms
                  within the hour, or call us directly for quick help.
                </p>
              </div>

              {/* Compact Nigeria Branch Switcher */}
              <div className="max-w-[360px] space-y-2 pt-1">
                <p className="type-chip text-hs-rose-soft">Choose your branch</p>
                <BranchSwitcher
                  branches={BRANCHES}
                  activeBranchId={form.branchId}
                  onChange={handleBranchChange}
                  tone="on-dark"
                />
              </div>
            </div>

            <div className="space-y-8">
              {/* Exact Scissor 2x2 Studio Details Grid (18px lead values) */}
              <dl className="grid grid-cols-1 gap-x-6 gap-y-7 border-t border-white/14 pt-7 sm:grid-cols-2">
                <div className="space-y-1">
                  <dt className="type-chip text-hs-muted-light">
                    Visit us ({activeBranch.city})
                  </dt>
                  <dd className="type-lead text-white">{activeBranch.address}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="type-chip text-hs-muted-light">Opening hours</dt>
                  <dd className="type-lead text-white">{activeBranch.hours}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="type-chip text-hs-muted-light">Call</dt>
                  <dd>
                    <a
                      href={activeBranch.phoneHref}
                      className="type-lead text-white transition-colors hover:text-hs-rose-soft"
                    >
                      {activeBranch.phone}
                    </a>
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="type-chip text-hs-muted-light">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${activeBranch.email}`}
                      className="type-lead text-white transition-colors hover:text-hs-rose-soft"
                    >
                      {activeBranch.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3">
                <Button href={activeBranch.phoneHref} variant="light" showArrow>
                  Call the salon
                </Button>
                <Button href={activeBranch.mapUrl} external variant="glass" showArrow>
                  Get directions
                </Button>
              </div>
            </div>
          </div>

          {/* Right Panel: Light Form Panel (Mobile: 24px 16px, Tablet: 32px, Desktop: 40px) */}
          <div className="rounded-[4px] border border-hs-border bg-hs-surface px-4 py-6 tablet:p-8 desktop:p-10">
            <AnimatePresence mode="wait">
              {confirmation ? (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  className="flex h-full flex-col justify-between gap-8"
                >
                  <div className="space-y-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-hs-rose text-white">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <p className="hs-tabular type-chip text-hs-rose-dark">
                        Request {confirmation.referenceCode}
                      </p>
                      <h3 className="type-h3 text-hs-indigo">
                        Your slot request is in.
                      </h3>
                      <p className="type-body text-hs-muted">
                        Thank you, {confirmation.request.name}. Our {confirmation.branchCity}{' '}
                        front desk confirms appointments within the hour. No payment was charged
                        online.
                      </p>
                    </div>

                    <dl className="divide-y divide-hs-border rounded-[4px] border border-hs-border bg-hs-surface-pure px-5">
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="type-meta text-hs-muted">Branch</dt>
                        <dd className="text-[15px] font-medium text-hs-indigo text-right">
                          {confirmation.branchCity} ({confirmation.branchAddress})
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="type-meta text-hs-muted">Service</dt>
                        <dd className="text-[15px] font-medium text-hs-indigo text-right">
                          {confirmation.serviceLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="type-meta text-hs-muted">Stylist</dt>
                        <dd className="text-[15px] font-medium text-hs-indigo text-right">
                          {confirmation.stylistLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="type-meta text-hs-muted">Preferred date</dt>
                        <dd className="hs-tabular text-[15px] font-medium text-hs-indigo">
                          {confirmation.request.preferredDate}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="type-meta text-hs-muted">Phone</dt>
                        <dd className="hs-tabular text-[15px] font-medium text-hs-indigo">
                          {confirmation.request.phone}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <Button type="button" variant="indigo" onClick={handleReset} className="w-fit">
                    Book another appointment
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-7"
                >
                  <div className="space-y-2">
                    <h3 className="type-h4 text-hs-indigo">Book your appointment</h3>
                    <p className="type-meta text-hs-muted">
                      Fields with a star (<span className="text-hs-rose-dark">*</span>) are
                      required.
                    </p>
                  </div>

                  {hasAttemptedSubmit && Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="rounded-[2px] border border-hs-rose-dark/35 bg-hs-rose-dark/8 px-4 py-3 text-[14px] font-medium text-hs-rose-dark"
                    >
                      Please fill in the required fields below.
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="booking-name" className="block text-[14px] font-medium text-hs-indigo">
                        Name <span className="text-hs-rose-dark">*</span>
                      </label>
                      <input
                        ref={nameRef}
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Tunde Adebayo"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        className={`${inputBase} ${
                          errors.name ? 'border-hs-rose-dark' : 'border-hs-border'
                        }`}
                      />
                      {errors.name && (
                        <p id="booking-name-error" className="text-[13px] text-hs-rose-dark">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="booking-phone" className="block text-[14px] font-medium text-hs-indigo">
                        Phone <span className="text-hs-rose-dark">*</span>
                      </label>
                      <input
                        ref={phoneRef}
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+234 809 555 0147"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                        className={`${inputBase} ${
                          errors.phone ? 'border-hs-rose-dark' : 'border-hs-border'
                        }`}
                      />
                      {errors.phone && (
                        <p id="booking-phone-error" className="text-[13px] text-hs-rose-dark">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Branch */}
                    <div className="space-y-1.5">
                      <label htmlFor="booking-branch" className="block text-[14px] font-medium text-hs-indigo">
                        Studio branch <span className="text-hs-rose-dark">*</span>
                      </label>
                      <select
                        ref={branchRef}
                        id="booking-branch"
                        value={form.branchId}
                        onChange={(e) => handleBranchChange(e.target.value as BranchId)}
                        aria-invalid={Boolean(errors.branchId)}
                        className={`${inputBase} ${
                          errors.branchId ? 'border-hs-rose-dark' : 'border-hs-border'
                        }`}
                      >
                        {BRANCHES.map((branch) => (
                          <option key={branch.id} value={branch.id}>
                            {branch.label}, {branch.district}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Date */}
                    <div className="space-y-1.5">
                      <label htmlFor="booking-date" className="block text-[14px] font-medium text-hs-indigo">
                        Preferred date <span className="text-hs-rose-dark">*</span>
                      </label>
                      <input
                        ref={dateRef}
                        id="booking-date"
                        type="date"
                        min={minDate}
                        value={form.preferredDate}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, preferredDate: e.target.value }));
                          if (errors.preferredDate) {
                            setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'booking-date-error' : undefined}
                        className={`${inputBase} ${
                          errors.preferredDate ? 'border-hs-rose-dark' : 'border-hs-border'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p id="booking-date-error" className="text-[13px] text-hs-rose-dark">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    {/* Service */}
                    <div className="space-y-1.5">
                      <label htmlFor="booking-service" className="block text-[14px] font-medium text-hs-indigo">
                        Service <span className="text-hs-rose-dark">*</span>
                      </label>
                      <select
                        ref={serviceRef}
                        id="booking-service"
                        value={form.serviceId}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, serviceId: e.target.value }));
                          if (errors.serviceId) {
                            setErrors((prev) => ({ ...prev, serviceId: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.serviceId)}
                        aria-describedby={errors.serviceId ? 'booking-service-error' : undefined}
                        className={`${inputBase} ${
                          prefillFlash
                            ? 'border-hs-rose bg-hs-rose/6'
                            : errors.serviceId
                              ? 'border-hs-rose-dark'
                              : 'border-hs-border'
                        }`}
                      >
                        <option value="">Choose a service</option>
                        {SERVICE_CATEGORIES.map((category) => (
                          <optgroup key={category.id} label={`${category.index} · ${category.title}`}>
                            {category.items.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name} ({item.priceLabel})
                              </option>
                            ))}
                          </optgroup>
                        ))}
                        <optgroup label="Add-ons">
                          {ADD_ON_ITEMS.map((addon) => (
                            <option key={addon.id} value={addon.id}>
                              {addon.name} ({addon.priceLabel})
                            </option>
                          ))}
                        </optgroup>
                      </select>
                      {errors.serviceId && (
                        <p id="booking-service-error" className="text-[13px] text-hs-rose-dark">
                          {errors.serviceId}
                        </p>
                      )}
                    </div>

                    {/* Preferred Stylist */}
                    <div className="space-y-1.5">
                      <label htmlFor="booking-stylist" className="block text-[14px] font-medium text-hs-indigo">
                        Preferred stylist
                      </label>
                      <select
                        id="booking-stylist"
                        value={form.stylistSlug}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            stylistSlug: e.target.value as StylistSlug | '',
                          }))
                        }
                        className={`${inputBase} ${
                          prefillFlash ? 'border-hs-rose bg-hs-rose/6' : 'border-hs-border'
                        }`}
                      >
                        <option value="">Any available stylist</option>
                        {STYLISTS.map((stylist) => (
                          <option key={stylist.slug} value={stylist.slug}>
                            {stylist.name} ({stylist.role})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-1.5">
                    <label htmlFor="booking-notes" className="block text-[14px] font-medium text-hs-indigo">
                      Extra notes (optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="Braid length, wig type, preferred time, bridal group, or home service address..."
                      value={form.notes}
                      onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                      className="w-full rounded-[2px] border border-hs-border bg-hs-surface-pure px-3.5 py-3 text-[15px] text-hs-indigo placeholder:text-hs-muted/70 transition-colors focus:border-hs-indigo focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      showArrow={!isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? 'Sending request...' : 'Confirm my slot'}
                    </Button>
                    <p className="type-meta text-hs-muted">
                      Confirmed by our {activeBranch.city} desk within 1 hour.
                    </p>
                  </div>

                  <noscript>
                    <p className="text-[13px] text-hs-rose-dark">
                      Enable JavaScript to submit this form.
                    </p>
                  </noscript>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
