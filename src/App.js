import React, { useState, useMemo } from 'react';

const eventsData = [
  {
    id: 1,
    title: "Team Meeting",
    date: "2025-08-07",
    time: "10:00",
    duration: 60,
    color: "blue"
  },
  {
    id: 2,
    title: "Project Review",
    date: "2025-08-07",
    time: "14:00",
    duration: 90,
    color: "green"
  },
  {
    id: 3,
    title: "Client Call",
    date: "2025-08-10",
    time: "11:00",
    duration: 45,
    color: "purple"
  },
  {
    id: 4,
    title: "Design Workshop",
    date: "2025-08-15",
    time: "09:00",
    duration: 120,
    color: "orange"
  },
  {
    id: 5,
    title: "Sprint Planning",
    date: "2025-08-15",
    time: "10:30",
    duration: 90,
    color: "red"
  },
  {
    id: 6,
    title: "Code Review",
    date: "2025-08-20",
    time: "15:00",
    duration: 60,
    color: "indigo"
  },
  {
    id: 7,
    title: "All Hands Meeting",
    date: "2025-08-25",
    time: "16:00",
    duration: 45,
    color: "pink"
  }
];

const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="15,18 9,12 15,6"></polyline>
  </svg>
);

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9,18 15,12 9,6"></polyline>
  </svg>
);

const Clock = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12,6 12,12 16,14"></polyline>
  </svg>
);

const AlertTriangle = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
    <path d="M12 9v4"></path>
    <path d="m12 17 .01 0"></path>
  </svg>
);

const formatDate = (date) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
};

const formatDateShort = (date) => {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
};

const isSameDay = (date1, date2) => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

const isSameMonth = (date1, date2) => {
  return date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

const parseDate = (dateString) => {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const getCalendarDays = (currentDate) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const firstDay = new Date(year, month, 1);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());
  
  const days = [];
  const currentDay = new Date(startDate);
  
  for (let i = 0; i < 42; i++) {
    days.push(new Date(currentDay));
    currentDay.setDate(currentDay.getDate() + 1);
  }
  
  return days;
};

const timeToMinutes = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours * 60 + minutes;
};

const colors = {
  blue: { bg: '#3B82F6', border: '#2563EB' },
  green: { bg: '#10B981', border: '#059669' },
  purple: { bg: '#8B5CF6', border: '#7C3AED' },
  orange: { bg: '#F97316', border: '#EA580C' },
  red: { bg: '#EF4444', border: '#DC2626' },
  indigo: { bg: '#6366F1', border: '#4F46E5' },
  pink: { bg: '#EC4899', border: '#DB2777' }
};

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  
  const today = new Date();

  const getOverlappingEvents = (date, events) => {
    const dayEvents = events.filter(event => 
      isSameDay(parseDate(event.date), date)
    );
    
    const overlapping = [];
    for (let i = 0; i < dayEvents.length; i++) {
      for (let j = i + 1; j < dayEvents.length; j++) {
        const event1 = dayEvents[i];
        const event2 = dayEvents[j];
        
        const start1 = timeToMinutes(event1.time);
        const end1 = start1 + event1.duration;
        const start2 = timeToMinutes(event2.time);
        const end2 = start2 + event2.duration;
        
        if ((start1 < end2 && end1 > start2)) {
          overlapping.push(event1.id, event2.id);
        }
      }
    }
    
    return [...new Set(overlapping)];
  };

  const calendarDays = useMemo(() => {
    return getCalendarDays(currentDate);
  }, [currentDate]);

  const getEventsForDate = (date) => {
    return eventsData.filter(event => 
      isSameDay(parseDate(event.date), date)
    );
  };
  
  const EventModal = ({ event, onClose }) => {
    if (!event) return null;
    
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '400px',
          width: '90%',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '16px'
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#1F2937',
              margin: 0
            }}>{event.title}</h3>
            <button
              onClick={onClose}
              style={{
                color: '#6B7280',
                fontSize: '24px',
                fontWeight: 'bold',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
          </div>
          <div style={{ color: '#6B7280' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <Clock />
              <span style={{ marginLeft: '8px' }}>{formatDateShort(parseDate(event.date))}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <Clock />
              <span style={{ marginLeft: '8px' }}>{event.time} ({event.duration} minutes)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: '16px',
                height: '16px',
                borderRadius: '4px',
                backgroundColor: colors[event.color]?.bg || colors.blue.bg,
                marginRight: '8px'
              }}></div>
              <span>Event Category: {event.color}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #F8FAFC, #EBF8FF)',
      padding: '16px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          padding: '24px',
          marginBottom: '24px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <h1 style={{
              fontSize: '30px',
              fontWeight: 'bold',
              color: '#1F2937',
              margin: 0
            }}>
              {formatDate(currentDate)}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => {
                  const newDate = new Date(currentDate);
                  newDate.setMonth(newDate.getMonth() - 1);
                  setCurrentDate(newDate);
                }}
                style={{
                  padding: '8px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  color: '#6B7280'
                }}
                title="Previous Month"
              >
                <ChevronLeft />
              </button>
              <button
                onClick={() => setCurrentDate(new Date())}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#3B82F6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Today
              </button>
              <button
                onClick={() => {
                  const newDate = new Date(currentDate);
                  newDate.setMonth(newDate.getMonth() + 1);
                  setCurrentDate(newDate);
                }}
                style={{
                  padding: '8px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  color: '#6B7280'
                }}
                title="Next Month"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
        
        {/* Calendar Grid */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          overflow: 'hidden'
        }}>
          {/* Week Header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            backgroundColor: '#F9FAFB',
            borderBottom: '1px solid #E5E7EB'
          }}>
            {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
              <div key={day} style={{
                padding: '16px',
                textAlign: 'center',
                fontWeight: '600',
                color: '#6B7280'
              }}>
                {day}
              </div>
            ))}
          </div>
          
          {/* Calendar Days */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)'
          }}>
            {calendarDays.map((day, index) => {
              const dayEvents = getEventsForDate(day);
              const overlappingEventIds = getOverlappingEvents(day, eventsData);
              const isCurrentMonth = isSameMonth(day, currentDate);
              const isToday = isSameDay(day, today);
              
              return (
                <div
                  key={index}
                  style={{
                    minHeight: '120px',
                    borderBottom: '1px solid #F3F4F6',
                    borderRight: '1px solid #F3F4F6',
                    padding: '8px',
                    backgroundColor: !isCurrentMonth ? '#F9FAFB' : isToday ? '#EBF8FF' : 'white'
                  }}
                >
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    color: !isCurrentMonth ? '#9CA3AF' : isToday ? '#2563EB' : '#374151'
                  }}>
                    <span>{day.getDate()}</span>
                    {isToday && (
                      <span style={{
                        marginLeft: '8px',
                        width: '8px',
                        height: '8px',
                        backgroundColor: '#3B82F6',
                        borderRadius: '50%',
                        display: 'inline-block'
                      }}></span>
                    )}
                  </div>
                  
                  {/* Events */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {dayEvents.slice(0, 3).map((event) => {
                      const isOverlapping = overlappingEventIds.includes(event.id);
                      return (
                        <div
                          key={event.id}
                          onClick={() => setSelectedEvent(event)}
                          style={{
                            fontSize: '12px',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            backgroundColor: colors[event.color]?.bg || colors.blue.bg,
                            color: 'white',
                            borderLeft: `4px solid ${colors[event.color]?.border || colors.blue.border}`,
                            boxShadow: isOverlapping ? '0 0 0 2px rgba(239, 68, 68, 0.5)' : 'none',
                            position: 'relative'
                          }}
                          title={`${event.title} - ${event.time}${isOverlapping ? ' (Conflict!)' : ''}`}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ 
                              fontWeight: '500',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              flex: 1
                            }}>{event.title}</span>
                            {isOverlapping && (
                              <AlertTriangle size={12} />
                            )}
                          </div>
                          <div style={{ fontSize: '10px', opacity: 0.9, marginTop: '2px' }}>{event.time}</div>
                        </div>
                      );
                    })}
                    
                    {dayEvents.length > 3 && (
                      <div style={{
                        fontSize: '12px',
                        color: '#6B7280',
                        fontWeight: '500',
                        backgroundColor: '#F3F4F6',
                        borderRadius: '4px',
                        padding: '4px 8px'
                      }}>
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Legend */}
        <div style={{
          marginTop: '24px',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          padding: '24px'
        }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1F2937',
            marginBottom: '16px',
            marginTop: 0
          }}>Legend</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: '16px',
                height: '16px',
                backgroundColor: '#EBF8FF',
                border: '2px solid #3B82F6',
                borderRadius: '4px',
                marginRight: '12px'
              }}></div>
              <span style={{ fontSize: '14px', color: '#6B7280' }}>Today</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <AlertTriangle size={16} />
              <span style={{ fontSize: '14px', color: '#6B7280', marginLeft: '8px' }}>Time Conflicts</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: '16px',
                height: '16px',
                backgroundColor: '#E5E7EB',
                borderRadius: '4px',
                marginRight: '12px'
              }}></div>
              <span style={{ fontSize: '14px', color: '#6B7280' }}>Other Months</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Clock />
              <span style={{ fontSize: '14px', color: '#6B7280', marginLeft: '8px' }}>Click for Details</span>
            </div>
          </div>
          
          {/* Color Legend */}
          <div style={{
            paddingTop: '16px',
            borderTop: '1px solid #E5E7EB'
          }}>
            <h4 style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '8px',
              marginTop: 0
            }}>Event Categories</h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
              gap: '8px'
            }}>
              {Object.entries(colors).map(([color, colorData]) => (
                <div key={color} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '2px',
                    backgroundColor: colorData.bg,
                    marginRight: '8px'
                  }}></div>
                  <span style={{
                    fontSize: '12px',
                    color: '#6B7280',
                    textTransform: 'capitalize'
                  }}>{color}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Event Modal */}
      <EventModal 
        event={selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />
    </div>
  );
};

export default Calendar;