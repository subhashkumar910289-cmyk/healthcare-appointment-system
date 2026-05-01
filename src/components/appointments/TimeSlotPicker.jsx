import React from 'react';

/**
 * Time slot picker for booking appointments
 * Placeholder — full implementation in Task 17
 */
function TimeSlotPicker({ slots = [], onSlotSelect, selectedSlot }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Select a Time Slot</h3>
      <div className="grid grid-cols-3 gap-2">
        {slots.map((slot) => (
          <button
            key={slot.slotId}
            onClick={() => !slot.isBooked && onSlotSelect && onSlotSelect(slot)}
            disabled={slot.isBooked}
            className={`px-3 py-2 text-sm rounded-md border min-h-[44px] ${
              slot.isBooked
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200'
                : selectedSlot?.slotId === slot.slotId
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
            }`}
          >
            {slot.startTime}–{slot.endTime}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TimeSlotPicker;
