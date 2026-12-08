import { getBranchById } from '../data/brand';
import { getServiceById } from '../data/services';
import { getStylistBySlug } from '../data/stylists';
import type { BookingConfirmation, BookingRequest } from '../types/domain';

/**
 * UI-only appointment request boundary (ARCHITECTURE.md §4.2 & §7.2).
 * Zero network calls or PII persistence in MVP; swap this single function
 * for a POST /api/bookings call in Phase 2 without modifying UI components.
 */
export async function submitBookingRequest(
  request: BookingRequest,
): Promise<BookingConfirmation> {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 350);
  });

  const branch = getBranchById(request.branchId);
  const service = getServiceById(request.serviceId);
  const stylist = getStylistBySlug(request.stylistSlug || undefined);

  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const branchCode = branch.city.slice(0, 3).toUpperCase();

  return {
    referenceCode: `HS-${branchCode}-${randomSuffix}`,
    submittedAt: new Date().toLocaleTimeString('en-NG', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    request,
    branchCity: branch.city,
    branchAddress: branch.address,
    serviceLabel: service ? `${service.name} (${service.priceLabel})` : request.serviceId,
    stylistLabel: stylist ? `${stylist.name} (${stylist.role})` : 'Any available stylist',
  };
}
