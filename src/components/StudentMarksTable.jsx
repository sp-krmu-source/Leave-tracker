import React, { useState } from 'react';
import { Edit2, Filter, Check, X } from 'lucide-react';

const StudentMarksTable = () => {
  // Generate 30 dummy students
  const generateStudents = () => {
    const batches = ['2021', '2022', '2023', '2024'];
    const sections = ['A', 'B', 'C'];
    const names = [
      'Rahul Kumar', 'Priya Singh', 'Amit Sharma', 'Sneha Patel', 'Vikram Reddy',
      'Anjali Gupta', 'Rohan Verma', 'Pooja Desai', 'Arjun Nair', 'Divya Iyer',
      'Karthik Rao', 'Meera Shah', 'Aditya Joshi', 'Kavya Menon', 'Siddharth Das',
      'Riya Kapoor', 'Nikhil Agarwal', 'Shreya Kulkarni', 'Manish Bhatt', 'Neha Saxena',
      'Varun Malhotra', 'Ishita Tandon', 'Gaurav Pandey', 'Sakshi Chopra', 'Abhinav Mehta',
      'Tanya Roy', 'Harsh Sinha', 'Pallavi Mishra', 'Suresh Kumar', 'Anita Yadav'
    ];

    return names.map((name, idx) => ({
      rollNo: `R${2021}${String(idx + 1).padStart(3, '0')}`,
      name: name,
      batch: batches[Math.floor(idx / 8) % batches.length],
      section: sections[idx % 3],
      technical: {
        mockInterview: 0,
        oops: 0,
        dbms: 0,
        problemSolving: 0,
        os: 0
      },
      aptitude: {
        test1: 0,
        test2: 0,
        test3: 0
      },
      amcat: 0
    }));
  };

  const [students, setStudents] = useState(generateStudents());
  const [filters, setFilters] = useState({
    batch: '',
    section: ''
  });
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleEdit = (rollNo, category, field) => {
    const student = students.find(s => s.rollNo === rollNo);
    const value = category ? student[category][field] : student[field];
    setEditingCell({ rollNo: rollNo, category: category, field: field });
    setEditValue(value.toString());
  };

  const handleSave = () => {
    if (!editingCell) return;
    
    const { rollNo, category, field } = editingCell;
    const value = parseFloat(editValue) || 0;
    
    setStudents(students.map(s => {
      if (s.rollNo === rollNo) {
        if (category) {
          return {
            ...s,
            [category]: { ...s[category], [field]: value }
          };
        }
        return { ...s, [field]: value };
      }
      return s;
    }));
    
    setEditingCell(null);
    setEditValue('');
  };

  const handleCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  const calculateTechnicalTotal = (technical) => {
    return technical.mockInterview + technical.oops + technical.dbms + 
           technical.problemSolving + technical.os;
  };

  const calculateAptitudeTotal = (aptitude) => {
    return aptitude.test1 + aptitude.test2 + aptitude.test3;
  };

  const calculateGrandTotal = (student) => {
    return calculateTechnicalTotal(student.technical) + 
           calculateAptitudeTotal(student.aptitude) + 
           student.amcat;
  };

  const filteredStudents = students.filter(s => {
    if (filters.batch && s.batch !== filters.batch) return false;
    if (filters.section && s.section !== filters.section) return false;
    return true;
  });

  const uniqueBatches = [...new Set(students.map(s => s.batch))].sort();
  const uniqueSections = ['A', 'B', 'C'];

  const EditableCell = ({ value, rollNo, category, field, maxValue }) => {
    const isEditing = editingCell?.rollNo === rollNo && 
                      editingCell?.category === category && 
                      editingCell?.field === field;

    if (isEditing) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <input
            type="number"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            style={{
              width: '60px',
              padding: '4px 8px',
              border: '2px solid #3b82f6',
              borderRadius: '4px',
              outline: 'none',
              fontSize: '14px'
            }}
            autoFocus
            max={maxValue}
            min="0"
          />
          <button
            onClick={handleSave}
            style={{
              background: '#10b981',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center'
            }}
            title="Save"
          >
            <Check style={{ width: '16px', height: '16px', color: 'white' }} />
          </button>
          <button
            onClick={handleCancel}
            style={{
              background: '#ef4444',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center'
            }}
            title="Cancel"
          >
            <X style={{ width: '16px', height: '16px', color: 'white' }} />
          </button>
        </div>
      );
    }

    return (
      <button
        onClick={() => handleEdit(rollNo, category, field)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '4px 8px',
          color: '#2563eb',
          textDecoration: 'underline',
          fontSize: '14px',
          fontWeight: '500'
        }}
        title="Click to edit"
      >
        {value}
      </button>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '24px' }}>
      <div style={{ maxWidth: '100%', margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px', marginTop: '0' }}>
            Student Assessment Management System
          </h1>
          
          <div style={{ display: 'flex', gap: '16px', marginBottom: '0', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Filter style={{ width: '20px', height: '20px', color: '#4b5563' }} />
              <span style={{ fontWeight: '600', color: '#374151' }}>Filters:</span>
            </div>
            
            <select
              value={filters.batch}
              onChange={(e) => setFilters({...filters, batch: e.target.value})}
              style={{
                padding: '8px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                outline: 'none',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <option value="">All Batches</option>
              {uniqueBatches.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            
            <select
              value={filters.section}
              onChange={(e) => setFilters({...filters, section: e.target.value})}
              style={{
                padding: '8px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                outline: 'none',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <option value="">All Sections</option>
              {uniqueSections.map(s => <option key={s} value={s}>Section {s}</option>)}
            </select>
            
            {(filters.batch || filters.section) && (
              <button
                onClick={() => setFilters({ batch: '', section: '' })}
                style={{
                  padding: '8px 16px',
                  background: '#e5e7eb',
                  color: '#374151',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Clear Filters
              </button>
            )}
            
            <span style={{ fontSize: '14px', color: '#6b7280', marginLeft: 'auto' }}>
              Showing {filteredStudents.length} of {students.length} students
            </span>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', fontSize: '14px', borderCollapse: 'collapse' }}>
              <thead style={{ background: 'linear-gradient(to right, #2563eb, #1d4ed8)', color: 'white' }}>
                <tr>
                  <th rowSpan={2} style={{ padding: '12px 16px', textAlign: 'left', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Roll No</th>
                  <th rowSpan={2} style={{ padding: '12px 16px', textAlign: 'left', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Name</th>
                  <th rowSpan={2} style={{ padding: '12px 16px', textAlign: 'left', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Batch</th>
                  <th rowSpan={2} style={{ padding: '12px 16px', textAlign: 'left', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Section</th>
                  <th colSpan={6} style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Technical Assessment (100 marks)</th>
                  <th colSpan={4} style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Aptitude Assessment (50 marks)</th>
                  <th rowSpan={2} style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>AmCAT<br/>(50)</th>
                  <th rowSpan={2} style={{ padding: '12px 16px', textAlign: 'center', border: '1px solid #3b82f6' }}>Total<br/>(200)</th>
                </tr>
                <tr>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Mock<br/>Interview<br/>(30)</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>OOPs<br/>(15)</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>DBMS<br/>(15)</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Problem<br/>Solving<br/>(25)</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>OS<br/>(15)</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', background: '#1e40af', border: '1px solid #3b82f6' }}>Total</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Test 1</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Test 2</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', border: '1px solid #3b82f6' }}>Test 3</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid #3b82f6', background: '#1e40af', border: '1px solid #3b82f6' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, idx) => (
                  <tr key={student.rollNo} style={{ background: idx % 2 === 0 ? '#f9fafb' : 'white' }}>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', fontWeight: '500', border: '1px solid #e5e7eb' }}>{student.rollNo}</td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', fontWeight: '500', border: '1px solid #e5e7eb' }}>{student.name}</td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', border: '1px solid #e5e7eb' }}>{student.batch}</td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', border: '1px solid #e5e7eb' }}>{student.section}</td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.technical.mockInterview} rollNo={student.rollNo} category="technical" field="mockInterview" maxValue={30} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.technical.oops} rollNo={student.rollNo} category="technical" field="oops" maxValue={15} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.technical.dbms} rollNo={student.rollNo} category="technical" field="dbms" maxValue={15} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.technical.problemSolving} rollNo={student.rollNo} category="technical" field="problemSolving" maxValue={25} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.technical.os} rollNo={student.rollNo} category="technical" field="os" maxValue={15} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', fontWeight: 'bold', background: '#dbeafe', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      {calculateTechnicalTotal(student.technical)}
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.aptitude.test1} rollNo={student.rollNo} category="aptitude" field="test1" maxValue={17} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.aptitude.test2} rollNo={student.rollNo} category="aptitude" field="test2" maxValue={17} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.aptitude.test3} rollNo={student.rollNo} category="aptitude" field="test3" maxValue={16} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', fontWeight: 'bold', background: '#dbeafe', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      {calculateAptitudeTotal(student.aptitude)}
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', textAlign: 'center', border: '1px solid #e5e7eb' }}>
                      <EditableCell value={student.amcat} rollNo={student.rollNo} category={null} field="amcat" maxValue={50} />
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', fontWeight: 'bold', background: '#d1fae5', textAlign: 'center', fontSize: '16px', border: '1px solid #e5e7eb' }}>
                      {calculateGrandTotal(student)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentMarksTable;