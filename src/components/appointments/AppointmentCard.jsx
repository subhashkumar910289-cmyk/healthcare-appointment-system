import React from 'react';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import Avatar from '../common/Avatar.jsx';

function AppointmentCard({ appointment, viewAs = 'patient', onCancel, onAccept, onReject }) {
  const isUpcoming = appointment.status === 'pending' || appointment.status === 'confirmed';
  const appointmentDate = new Date(appointment.date);
  const now = new Date();
  const hoursUntil = (appointmentDate - now) / (1000 * 60 * 60);
  const canCancel = isUpcoming && hoursUntil > 24;

  const formattedDate = appointmentDate.toLocaleDateString('en-US', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
  });

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar
            src={viewAs === 'patient' ? appointment.doctorPhoto : appointment.patientPhoto}
            name={viewAs === 'patient' ? appointment.doctorName : appointment.patientName}
            size="md"
          />
          <div>
            <p className="font-semibold text-gray-900">
              {viewAs === 'patient' ? appointment.doctorName : appointment.patientName}
            </p>
            {viewAs === 'patient' && (
              <p className="text-sm text-blue-600">{appointment.doctorSpecialty}</p>
            )}
          </div>
        </div>
        <Badge status={appointment.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg className="h-4 w-4 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {formattedDate}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg className="h-4 w-4 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {appointment.timeSlot}
        </div>
      </div>

      {appointment.referenceNumber && (
        <p className="mt-2 text-xs text-gray-400">Ref: {appointment.referenceNumber}</p>
      )}

      {/* Actions */}
      <div className="mt-4 flex gap-2 flex-wrap">
        {viewAs === 'patient' && canCancel && (
          <Button variant="danger" size="sm" onClick={() => onCancel?.(appointment.id)}>
            Cancel
          </Button>
        )}
        {viewAs === 'patient' && isUpcoming && !canCancel && hoursUntil > 0 && (
          <p className="text-xs text-gray-400 italic">Cannot cancel within 24 hours</p>
        )}
        {viewAs === 'doctor' && appointment.status === 'pending' && (
          <>
            <Button variant="success" size="sm" onClick={() => onAccept?.(appointment.id)}>Accept</Button>
            <Button variant="danger" size="sm" onClick={() => onReject?.(appointment.id)}>Reject</Button>
          </>
        )}
      </div>
    </div>
  );
}

export default AppointmentCard;
