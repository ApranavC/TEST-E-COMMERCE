'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Clock, Check, X } from 'lucide-react'
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, isBefore } from 'date-fns'
import { cn } from '@/lib/utils'

interface TimeSlot {
  id: string
  time: string
  isAvailable: boolean
  isBooked: boolean
}

interface AvailabilityCalendarProps {
  panditId: string
  onDateSelect: (date: Date) => void
  onTimeSlotSelect: (slot: TimeSlot) => void
  selectedDate?: Date
  selectedTimeSlot?: TimeSlot
  className?: string
}

export default function AvailabilityCalendar({
  panditId,
  onDateSelect,
  onTimeSlotSelect,
  selectedDate,
  selectedTimeSlot,
  className
}: AvailabilityCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([
    { id: '1', time: '09:00 AM', isAvailable: true, isBooked: false },
    { id: '2', time: '10:00 AM', isAvailable: true, isBooked: false },
    { id: '3', time: '11:00 AM', isAvailable: true, isBooked: false },
    { id: '4', time: '12:00 PM', isAvailable: false, isBooked: false },
    { id: '5', time: '01:00 PM', isAvailable: true, isBooked: false },
    { id: '6', time: '02:00 PM', isAvailable: true, isBooked: false },
    { id: '7', time: '03:00 PM', isAvailable: true, isBooked: false },
    { id: '8', time: '04:00 PM', isAvailable: true, isBooked: false },
    { id: '9', time: '05:00 PM', isAvailable: true, isBooked: false },
    { id: '10', time: '06:00 PM', isAvailable: true, isBooked: false },
  ])

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1))
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1))

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const handleDateClick = (date: Date) => {
    if (!isBefore(date, new Date())) {
      onDateSelect(date)
    }
  }

  const handleTimeSlotClick = (slot: TimeSlot) => {
    if (slot.isAvailable && !slot.isBooked) {
      onTimeSlotSelect(slot)
    }
  }

  const isDateSelected = (date: Date) => {
    return selectedDate && isSameDay(date, selectedDate)
  }

  const isDateDisabled = (date: Date) => {
    return isBefore(date, new Date())
  }

  return (
    <div className={cn('card p-6', className)}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-secondary-900 mb-2">
          Select Date & Time
        </h3>
        <p className="text-sm text-secondary-600">
          Choose your preferred date and time for the puja ceremony
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-secondary-900">Calendar</h4>
            <div className="flex items-center space-x-2">
              <button
                onClick={prevMonth}
                className="p-1 text-secondary-500 hover:text-secondary-700 transition-colors duration-200"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-sm font-medium text-secondary-700 min-w-[100px] text-center">
                {format(currentMonth, 'MMMM yyyy')}
              </span>
              <button
                onClick={nextMonth}
                className="p-1 text-secondary-500 hover:text-secondary-700 transition-colors duration-200"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Day Headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div
                key={day}
                className="h-10 flex items-center justify-center text-xs font-medium text-secondary-500"
              >
                {day}
              </div>
            ))}

            {/* Calendar Days */}
            {days.map((day, index) => {
              const isSelected = isDateSelected(day)
              const isDisabled = isDateDisabled(day)
              const isCurrentDay = isToday(day)

              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(day)}
                  disabled={isDisabled}
                  className={cn(
                    'h-10 rounded-lg text-sm font-medium transition-colors duration-200',
                    isSelected
                      ? 'bg-primary-600 text-white'
                      : isCurrentDay
                      ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                      : isDisabled
                      ? 'text-secondary-300 cursor-not-allowed'
                      : 'text-secondary-700 hover:bg-secondary-100'
                  )}
                >
                  {format(day, 'd')}
                </button>
              )
            })}
          </div>

          {/* Calendar Legend */}
          <div className="mt-4 flex items-center justify-center space-x-4 text-xs text-secondary-600">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary-600 rounded"></div>
              <span>Selected</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary-100 border-2 border-primary-300 rounded"></div>
              <span>Today</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-secondary-100 rounded"></div>
              <span>Available</span>
            </div>
          </div>
        </div>

        {/* Time Slots */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-secondary-900">Time Slots</h4>
            {selectedDate && (
              <span className="text-sm text-secondary-600">
                {format(selectedDate, 'EEEE, MMMM d, yyyy')}
              </span>
            )}
          </div>

          {selectedDate ? (
            <div className="grid grid-cols-2 gap-3">
              {timeSlots.map((slot) => {
                const isSelected = selectedTimeSlot?.id === slot.id
                const isDisabled = !slot.isAvailable || slot.isBooked

                return (
                  <button
                    key={slot.id}
                    onClick={() => handleTimeSlotClick(slot)}
                    disabled={isDisabled}
                    className={cn(
                      'p-3 rounded-lg border text-sm font-medium transition-all duration-200',
                      isSelected
                        ? 'bg-primary-600 text-white border-primary-600'
                        : isDisabled
                        ? 'bg-secondary-100 text-secondary-400 border-secondary-200 cursor-not-allowed'
                        : 'bg-white text-secondary-700 border-secondary-300 hover:border-primary-300 hover:bg-primary-50'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{slot.time}</span>
                      </div>
                      {isSelected && <Check className="h-4 w-4" />}
                      {slot.isBooked && <X className="h-4 w-4 text-error-500" />}
                    </div>
                    {slot.isBooked && (
                      <div className="mt-1 text-xs text-error-600">
                        Booked
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 text-secondary-300 mx-auto mb-3" />
              <p className="text-secondary-600">
                Select a date to view available time slots
              </p>
            </div>
          )}

          {/* Time Slot Legend */}
          {selectedDate && (
            <div className="mt-4 flex items-center justify-center space-x-4 text-xs text-secondary-600">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-primary-600 rounded"></div>
                <span>Selected</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-white border border-secondary-300 rounded"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-secondary-100 rounded"></div>
                <span>Unavailable</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Selected Date & Time Summary */}
      {selectedDate && selectedTimeSlot && (
        <div className="mt-6 p-4 bg-primary-50 rounded-lg border border-primary-200">
          <h5 className="font-medium text-primary-900 mb-2">Selected Schedule</h5>
          <div className="flex items-center justify-between">
            <div className="text-sm text-primary-700">
              <div>{format(selectedDate, 'EEEE, MMMM d, yyyy')}</div>
              <div>{selectedTimeSlot.time}</div>
            </div>
            <button
              onClick={() => {
                onDateSelect(undefined as any)
                onTimeSlotSelect(undefined as any)
              }}
              className="text-sm text-primary-600 hover:text-primary-800 font-medium"
            >
              Change
            </button>
          </div>
        </div>
      )}
    </div>
  )
} 