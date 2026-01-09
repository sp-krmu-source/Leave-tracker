import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const LeaveTracker = () => {
  const [leaves, setLeaves] = useState([]);
  const [employeeName, setEmployeeName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [hoveredLeave, setHoveredLeave] = useState(null);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const colors = ['#051fa4ff', '#ED985F','#06a31eff', '#9c0606ff', '#edd20aff','#6a2cfbff','#dc0dd5ff'];

  // useEffect(() => {
  //   const savedLeaves = JSON.parse(localStorage.getItem('leaveTracker2026') || '[]');
  //   setLeaves(savedLeaves);
  // }, []);

  // useEffect(() => {
  //   localStorage.setItem('leaveTracker2026', JSON.stringify(leaves));
  // }, [leaves]);


  useEffect(() => {
  const saved = localStorage.getItem('leaveTracker2026');
  if (saved) {
    setLeaves(JSON.parse(saved));
  }
}, []);

useEffect(() => {
  if (leaves.length > 0) {
    localStorage.setItem('leaveTracker2026', JSON.stringify(leaves));
  }
}, [leaves]);

  const getEmployeeColor = (name) => {
    const existingLeave = leaves.find(l => l.employeeName === name);
    if (existingLeave) return existingLeave.color;
    
    const employeeNames = [...new Set(leaves.map(l => l.employeeName))];
    const colorIndex = employeeNames.length % colors.length;
    return colors[colorIndex];
  };

  const handleAddLeave = () => {
    if (!employeeName.trim() || !startDate || !endDate) return;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (end < start) {
      alert('End date must be after start date');
      return;
    }
    
    const newLeave = {
      id: Date.now(),
      employeeName: employeeName.trim(),
      startDate: startDate,
      endDate: endDate,
      color: getEmployeeColor(employeeName.trim())
    };
    
    setLeaves([...leaves, newLeave]);
    setEmployeeName('');
    setStartDate('');
    setEndDate('');
  };

  const deleteLeave = (id) => {
    setLeaves(leaves.filter(l => l.id !== id));
  };

  const isDateInRange = (checkDate, startDate, endDate) => {
    const check = new Date(checkDate);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return check >= start && check <= end;
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (month) => {
    return new Date(2026, month + 1, 0).getDate();
  };

  const renderMonth = (monthIndex) => {
    const daysInMonth = getDaysInMonth(monthIndex);
    const firstDay = new Date(2026, monthIndex, 1).getDay();
    const weeks = [];
    let week = new Array(7).fill(null);
    
    for (let day = 1; day <= daysInMonth; day++) {
      const dayIndex = (day + firstDay - 1) % 7;
      week[dayIndex] = day;
      
      if (dayIndex === 6 || day === daysInMonth) {
        weeks.push([...week]);
        week = new Array(7).fill(null);
      }
    }
    
    return (
      <div key={monthIndex} style={styles.monthCard}>
        <h3 style={styles.monthTitle}>{months[monthIndex]} 2026</h3>
        <div style={styles.weekDaysGrid}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} style={styles.weekDay}>
              {day}
            </div>
          ))}
        </div>
        <div style={styles.calendarGrid}>
          {weeks.map((week, weekIdx) => (
            <div key={weekIdx} style={styles.weekRow}>
              {week.map((day, dayIdx) => {
                const currentDate = day ? `2026-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : null;
                const leavesOnDate = currentDate ? leaves.filter(leave => 
                  isDateInRange(currentDate, leave.startDate, leave.endDate)
                ) : [];
                
                const cellKey = `${monthIndex}-${weekIdx}-${dayIdx}`;
                const isHovered = hoveredCell === cellKey;
                
                return (
                  <div 
                    key={dayIdx} 
                    style={styles.dayCell}
                    onMouseEnter={() => day && setHoveredCell(cellKey)}
                    onMouseLeave={() => setHoveredCell(null)}
                  >
                    <div style={{...styles.dayNumber, color: day ? '#001F3D' : '#E6E6E6'}}>
                      {day || ''}
                    </div>
                    {leavesOnDate.map((leave, idx) => {
                      const leaveStart = new Date(leave.startDate);
                      const leaveEnd = new Date(leave.endDate);
                      const currentDay = day ? new Date(2026, monthIndex, day) : null;
                      
                      if (!currentDay) return null;
                      
                      const isFirstDay = leaveStart.getTime() === currentDay.getTime();
                      const isLastDay = leaveEnd.getTime() === currentDay.getTime();
                      
                      let width = '100%';
                      let left = '0';
                      
                      if (isFirstDay && isLastDay) {
                        width = '100%';
                        left = '0';
                      } else if (isFirstDay) {
                        width = '50%';
                        left = '50%';
                      } else if (isLastDay) {
                        width = '50%';
                        left = '0';
                      }
                      
                      return (
                        <div
                          key={leave.id}
                          style={{
                            ...styles.leaveLine,
                            backgroundColor: leave.color,
                            width: width,
                            left: left,
                            bottom: `${8 + idx * 5}px`,
                            height: isHovered ? '100%' : '3px',
                            transition: 'height 0.2s ease',
                            opacity: isHovered ? 0.3 : 1
                          }}
                          onMouseEnter={(e) => {
                            setHoveredLeave(leave);
                            setMousePos({ x: e.clientX, y: e.clientY });
                          }}
                          onMouseMove={(e) => {
                            setMousePos({ x: e.clientX, y: e.clientY });
                          }}
                          onMouseLeave={() => setHoveredLeave(null)}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#F5F5F5',
      padding: '32px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    maxWidth: {
      maxWidth: '1400px',
      margin: '0 auto'
    },
    title: {
      fontSize: '32px',
      fontWeight: '700',
      color: '#001F3D',
      marginBottom: '32px',
      textAlign: 'center'
    },
    formCard: {
      backgroundColor: '#FFFFFF',
      padding: '28px',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0, 31, 61, 0.08)',
      marginBottom: '32px'
    },
    formTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#001F3D',
      marginBottom: '20px'
    },
    formRow: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
      alignItems: 'center'
    },
    input: {
      flex: '1',
      minWidth: '200px',
      padding: '12px 16px',
      border: '2px solid #E6E6E6',
      borderRadius: '8px',
      fontSize: '15px',
      outline: 'none',
      transition: 'border-color 0.2s',
      backgroundColor: '#FFFFFF'
    },
    dateInput: {
      padding: '12px 16px',
      border: '2px solid #E6E6E6',
      borderRadius: '8px',
      fontSize: '15px',
      outline: 'none',
      transition: 'border-color 0.2s',
      backgroundColor: '#FFFFFF'
    },
    button: {
      padding: '12px 28px',
      backgroundColor: '#001F3D',
      color: '#FFFFFF',
      border: 'none',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      whiteSpace: 'nowrap'
    },
    leavesCard: {
      backgroundColor: '#FFFFFF',
      padding: '28px',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0, 31, 61, 0.08)',
      marginBottom: '32px'
    },
    leavesTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#001F3D',
      marginBottom: '20px'
    },
    leavesList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    leaveItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px',
      backgroundColor: '#F5F5F5',
      borderRadius: '8px'
    },
    leaveInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      flex: 1
    },
    colorBar: {
      width: '60px',
      height: '4px',
      borderRadius: '2px'
    },
    employeeName: {
      fontWeight: '600',
      color: '#001F3D',
      fontSize: '15px'
    },
    dateRange: {
      color: '#666666',
      fontSize: '14px'
    },
    deleteButton: {
      background: 'none',
      border: 'none',
      color: '#ED985F',
      cursor: 'pointer',
      padding: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '4px',
      transition: 'background-color 0.2s'
    },
    monthsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '24px'
    },
    monthCard: {
      backgroundColor: '#FFFFFF',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0, 31, 61, 0.08)',
      border: '1px solid #E6E6E6'
    },
    monthTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#001F3D',
      marginBottom: '16px',
      textAlign: 'center'
    },
    weekDaysGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '4px',
      marginBottom: '8px'
    },
    weekDay: {
      fontSize: '12px',
      fontWeight: '600',
      color: '#666666',
      textAlign: 'center',
      padding: '8px 0'
    },
    calendarGrid: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    weekRow: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '4px'
    },
    dayCell: {
      position: 'relative',
      height: '40px',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '4px',
      cursor: 'pointer',
      borderRadius: '4px',
      transition: 'background-color 0.2s'
    },
    dayNumber: {
      fontSize: '14px',
      fontWeight: '500',
      zIndex: 10,
      position: 'relative'
    },
    leaveLine: {
      position: 'absolute',
      cursor: 'pointer',
      zIndex: 5,
      borderRadius: '2px'
    },
    tooltip: {
      position: 'fixed',
      backgroundColor: '#001F3D',
      color: '#FFFFFF',
      padding: '10px 14px',
      borderRadius: '6px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      fontSize: '13px',
      pointerEvents: 'none',
      zIndex: 1000
    },
    tooltipName: {
      fontWeight: '600',
      marginBottom: '4px'
    },
    tooltipDate: {
      fontSize: '12px',
      opacity: 0.9
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        <h1 style={styles.title}>Employee Leave Tracker 2026</h1>
        
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Add Leave</h2>
          <div style={styles.formRow}>
            <input
              type="text"
              placeholder="Employee Name"
              value={employeeName}
              onChange={(e) => setEmployeeName(e.target.value)}
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#ED985F'}
              onBlur={(e) => e.target.style.borderColor = '#E6E6E6'}
            />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              min="2026-01-01"
              max="2026-12-31"
              style={styles.dateInput}
              onFocus={(e) => e.target.style.borderColor = '#ED985F'}
              onBlur={(e) => e.target.style.borderColor = '#E6E6E6'}
            />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate || "2026-01-01"}
              max="2026-12-31"
              style={styles.dateInput}
              onFocus={(e) => e.target.style.borderColor = '#ED985F'}
              onBlur={(e) => e.target.style.borderColor = '#E6E6E6'}
            />
            <button
              onClick={handleAddLeave}
              style={styles.button}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#ED985F'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#001F3D'}
            >
              Add Leave
            </button>
          </div>
        </div>

        {leaves.length > 0 && (
          <div style={styles.leavesCard}>
            <h2 style={styles.leavesTitle}>Active Leaves</h2>
            <div style={styles.leavesList}>
              {leaves.map(leave => (
                <div key={leave.id} style={styles.leaveItem}>
                  <div style={styles.leaveInfo}>
                    <div
                      style={{...styles.colorBar, backgroundColor: leave.color}}
                    />
                    <span style={styles.employeeName}>{leave.employeeName}</span>
                    <span style={styles.dateRange}>
                      {new Date(leave.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - {new Date(leave.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteLeave(leave.id)}
                    style={styles.deleteButton}
                    onMouseEnter={(e) => e.target.parentElement.style.backgroundColor = '#FFE5D9'}
                    onMouseLeave={(e) => e.target.parentElement.style.backgroundColor = 'transparent'}
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={styles.monthsGrid}>
          {months.map((_, idx) => renderMonth(idx))}
        </div>

        {hoveredLeave && (
          <div
            style={{
              ...styles.tooltip,
              left: mousePos.x + 15,
              top: mousePos.y + 15
            }}
          >
            <div style={styles.tooltipName}>{hoveredLeave.employeeName}</div>
            <div style={styles.tooltipDate}>
              {new Date(hoveredLeave.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(hoveredLeave.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaveTracker;