import { BRANCHES } from '../data/brand';
import { getServiceById } from '../data/services';
import { isStylistSlug } from '../data/stylists';
import type {
  BookingFieldErrors,
  BookingRequest,
  BranchId,
  StylistSlug,
} from '../types/domain';

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isBranchId(value: string): value is BranchId {
  return BRANCHES.some((branch) => branch.id === value);
}

/**
 * Strictly allow-list validates URL query params (?branch=&service=&stylist=)
 * against known domain IDs (ARCHITECTURE.md §6 & §7.1).
 */
export function parseBookingParams(search: string): {
  branchId?: BranchId;
  serviceId?: string;
  stylistSlug?: StylistSlug;
} {
  const params = new URLSearchParams(search);
  const rawBranch = params.get('branch')?.trim().toLowerCase() ?? '';
  const rawService = params.get('service')?.trim().toLowerCase() ?? '';
  const rawStylist = params.get('stylist')?.trim().toLowerCase() ?? '';

  const result: {
    branchId?: BranchId;
    serviceId?: string;
    stylistSlug?: StylistSlug;
  } = {};

  if (rawBranch && isBranchId(rawBranch)) {
    result.branchId = rawBranch;
  }
  if (rawService && getServiceById(rawService)) {
    result.serviceId = rawService;
  }
  if (rawStylist && isStylistSlug(rawStylist)) {
    result.stylistSlug = rawStylist;
  }

  return result;
}

export function validateBookingRequest(request: BookingRequest): BookingFieldErrors {
  const errors: BookingFieldErrors = {};
  const trimmedName = request.name.trim();
  const phoneDigits = request.phone.replace(/\D/g, '');
  const today = getTodayIsoDate();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid Nigerian or international phone number.';
  }

  if (!isBranchId(request.branchId)) {
    errors.branchId = 'Please select a studio branch.';
  }

  if (!request.preferredDate) {
    errors.preferredDate = 'Please select a preferred date.';
  } else if (request.preferredDate < today) {
    errors.preferredDate = 'Please choose today or a future date.';
  }

  if (!request.serviceId || !getServiceById(request.serviceId)) {
    errors.serviceId = 'Please choose a service.';
  }

  return errors;
}
