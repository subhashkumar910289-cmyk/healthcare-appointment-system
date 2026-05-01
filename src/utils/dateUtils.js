import { APPOINTMENT_STATUS } from './constants.js';

/**
 * Format a date string or Date object to a human-readable string
 * @param {string|Date} date
 * @returns {string}
 */
export function formatDate(date) {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format a time slot string (HH:MM–HH:MM) to a human-readable string
 * @param {string} slot - e.g. "09:00–09:30"
 * @returns {string}
 */
export function formatTime(slot) {
  if (!slot) return '';
  return slot;
}

/**
 * Check if a given appointment datetime is more than 24 hours away from now
 * @param {string} dateString - YYYY-MM-DD
 * @param {string} timeSlot - HH:MM–HH:MM (uses start time)
 * @returns {boolean}
 */
export function isMoreThan24HoursAway(dateString, timeSlot) {
  if (!dateString) return false;
  const startTime = timeSlot ? timeSlot.split('–')[0] : '00:00';
  const [hours, minutes] = startTime.split(':').map(Number);
  const appointmentDate = new Date(dateString);
  appointmentDate.setHours(hours, minutes, 0, 0);
  const now = new Date();
  const diffMs = appointmentDate.getTime() - now.getTime();
  return diffMs > 24 * 60 * 60 * 1000;
}

/**
 * Check if an appointment date is in the past
 * @param {string} dateString - YYYY-MM-DD
 * @returns {boolean}
 */
export function isPastAppointment(dateString) {
  if (!dateString) return false;
  const appointmentDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return appointmentDate < today;
}

/**
 * Group appointments into upcoming and past sections
 * @param {Array} appointments
 * @returns {{ upcoming: Array, past: Array }}
 */
export function groupAppointmentsByStatus(appointments) {
  if (!Array.isArray(appointments)) return { upcoming: [], past: [] };

  const upcoming = [];
  const past = [];

  for (const appt of appointments) {
    const isUpcomingStatus =
      appt.status === APPOINTMENT_STATUS.PENDING ||
      appt.status === APPOINTMENT_STATUS.CONFIRMED;
    const isPast = isPastAppointment(appt.date);

    if (isUpcomingStatus && !isPast) {
      upcoming.push(appt);
    } else {
      past.push(appt);
    }
  }

  return { upcoming, past };
}
