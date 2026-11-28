import React, { useState, useEffect } from 'react';
import { studentService, courseService } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CampusManagement() {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('students');

  // Students state
  const [students, setStudents] = useState([]);
  const [studentForm, setStudentForm] = useState({ name: '', email: '', department: '' });
  const [editingStudentId, setEditingStudentId] = useState(null);

  // Courses state
  const [courses, setCourses] = useState([]);
  const [courseForm, setCourseForm] = useState({ name: '', credits: 3 });
  const [editingCourseId, setEditingCourseId] = useState(null);

  // Feedback banner state
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'students') {
        const data = await studentService.getAllStudents();
        setStudents(data);
      } else {
        const data = await courseService.getAllCourses();
        setCourses(data);
      }
    } catch (err) {
      console.error("Failed to load data:", err);
      showBanner("Error fetching data from Spring Boot Microservices", "error");
    } finally {
      setLoading(false);
    }
  };

  const showBanner = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  };

  // --- STUDENT HANDLERS ---
  const handleSaveStudent = async (e) => {
    e.preventDefault();
    if (!studentForm.name || !studentForm.email || !studentForm.department) return;
    try {
      if (editingStudentId) {
        await studentService.updateStudent(editingStudentId, studentForm);
        showBanner("Student updated successfully!");
      } else {
        await studentService.createStudent(studentForm);
        showBanner("Student created successfully!");
      }
      setStudentForm({ name: '', email: '', department: '' });
      setEditingStudentId(null);
      fetchData();
    } catch (err) {
      showBanner(err.response?.data?.error || err.message || "Failed to save student. ADMIN role required!", "error");
    }
  };

  const handleEditStudent = (st) => {
    setEditingStudentId(st.id);
    setStudentForm({ name: st.name, email: st.email, department: st.department });
  };

  const handleDeleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student record?")) return;
    try {
      await studentService.deleteStudent(id);
      showBanner("Student deleted successfully!");
      fetchData();
    } catch (err) {
      showBanner(err.response?.data?.error || "Failed to delete student. ADMIN role required!", "error");
    }
  };

  // --- COURSE HANDLERS ---
  const handleSaveCourse = async (e) => {
    e.preventDefault();
    if (!courseForm.name) return;
    try {
      if (editingCourseId) {
        await courseService.updateCourse(editingCourseId, courseForm);
        showBanner("Course updated successfully!");
      } else {
        await courseService.createCourse(courseForm);
        showBanner("Course created successfully!");
      }
      setCourseForm({ name: '', credits: 3 });
      setEditingCourseId(null);
      fetchData();
    } catch (err) {
      showBanner(err.response?.data?.error || err.message || "Failed to save course. ADMIN role required!", "error");
    }
  };

  const handleEditCourse = (c) => {
    setEditingCourseId(c.id);
    setCourseForm({ name: c.name, credits: c.credits });
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course record?")) return;
    try {
      await courseService.deleteCourse(id);
      showBanner("Course deleted successfully!");
      fetchData();
    } catch (err) {
      showBanner(err.response?.data?.error || "Failed to delete course. ADMIN role required!", "error");
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a' }}>Campus Microservices Dashboard</h1>
          <p style={{ margin: '4px 0 0', color: '#64748b' }}>
            Connected to Spring Cloud Gateway on <strong>http://localhost:8080</strong> | Logged in as: <strong>{user?.name || user?.username}</strong> ({user?.role || 'USER'})
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setActiveTab('students')}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: 600,
              cursor: 'pointer',
              background: activeTab === 'students' ? '#2563eb' : '#e2e8f0',
              color: activeTab === 'students' ? '#fff' : '#334155'
            }}
          >
            🎓 Student Service
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: 600,
              cursor: 'pointer',
              background: activeTab === 'courses' ? '#2563eb' : '#e2e8f0',
              color: activeTab === 'courses' ? '#fff' : '#334155'
            }}
          >
            📚 Course Service
          </button>
        </div>
      </div>

      {/* Banner Message */}
      {message && (
        <div style={{
          padding: '12px 16px',
          borderRadius: '8px',
          marginBottom: '20px',
          background: message.type === 'error' ? '#fef2f2' : '#f0fdf4',
          color: message.type === 'error' ? '#991b1b' : '#166534',
          border: `1px solid ${message.type === 'error' ? '#fca5a5' : '#86efac'}`
        }}>
          {message.text}
        </div>
      )}

      {/* TAB CONTENT: STUDENTS */}
      {activeTab === 'students' && (
        <div style={{ display: 'grid', gridTemplateColumns: isAdmin ? '1fr 320px' : '1fr', gap: '24px' }}>
          {/* Table */}
          <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <h2 style={{ marginTop: 0, fontSize: '20px', color: '#1e293b' }}>Student Records ({students.length})</h2>
            {loading ? <p>Loading students from Spring Boot...</p> : (
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b' }}>
                    <th style={{ padding: '12px 8px' }}>ID</th>
                    <th style={{ padding: '12px 8px' }}>Name</th>
                    <th style={{ padding: '12px 8px' }}>Email</th>
                    <th style={{ padding: '12px 8px' }}>Department</th>
                    {isAdmin && <th style={{ padding: '12px 8px', textAlign: 'right' }}>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {students.map(st => (
                    <tr key={st.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px 8px', fontWeight: 600 }}>#{st.id}</td>
                      <td style={{ padding: '12px 8px' }}>{st.name}</td>
                      <td style={{ padding: '12px 8px', color: '#2563eb' }}>{st.email}</td>
                      <td style={{ padding: '12px 8px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '12px', background: '#eff6ff', color: '#1d4ed8', fontSize: '13px', fontWeight: 500 }}>
                          {st.department}
                        </span>
                      </td>
                      {isAdmin && (
                        <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                          <button onClick={() => handleEditStudent(st)} style={{ marginRight: '8px', padding: '4px 8px', background: '#f1f5f9', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                          <button onClick={() => handleDeleteStudent(st.id)} style={{ padding: '4px 8px', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                        </td>
                      )}
                    </tr>
                  ))}
                  {students.length === 0 && (
                    <tr><td colSpan={isAdmin ? 5 : 4} style={{ textAlign: 'center', padding: '24px', color: '#94a3b8' }}>No students found in Database.</td></tr>
                  )}
                </tbody>
              </table>
            )}
          </div>

          {/* Form Side Panel for ADMIN */}
          {isAdmin && (
            <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', height: 'fit-content' }}>
              <h3 style={{ marginTop: 0, fontSize: '18px' }}>{editingStudentId ? 'Edit Student' : 'Add New Student'}</h3>
              <form onSubmit={handleSaveStudent}>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: '#475569', marginBottom: '4px' }}>Full Name</label>
                  <input
                    type="text"
                    required
                    value={studentForm.name}
                    onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: '#475569', marginBottom: '4px' }}>Email Address</label>
                  <input
                    type="email"
                    required
                    value={studentForm.email}
                    onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                    placeholder="john@campus.edu"
                  />
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: '#475569', marginBottom: '4px' }}>Department</label>
                  <input
                    type="text"
                    required
                    value={studentForm.department}
                    onChange={(e) => setStudentForm({ ...studentForm, department: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                    placeholder="Computer Science"
                  />
                </div>
                <button
                  type="submit"
                  style={{ width: '100%', padding: '10px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
                >
                  {editingStudentId ? 'Update Student' : 'Save Student'}
                </button>
                {editingStudentId && (
                  <button
                    type="button"
                    onClick={() => { setEditingStudentId(null); setStudentForm({ name: '', email: '', department: '' }); }}
                    style={{ width: '100%', padding: '8px', marginTop: '8px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                  >
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: COURSES */}
      {activeTab === 'courses' && (
        <div style={{ display: 'grid', gridTemplateColumns: isAdmin ? '1fr 320px' : '1fr', gap: '24px' }}>
          {/* Table */}
          <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <h2 style={{ marginTop: 0, fontSize: '20px', color: '#1e293b' }}>Course Catalog ({courses.length})</h2>
            {loading ? <p>Loading courses from Spring Boot...</p> : (
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b' }}>
                    <th style={{ padding: '12px 8px' }}>ID</th>
                    <th style={{ padding: '12px 8px' }}>Course Title</th>
                    <th style={{ padding: '12px 8px' }}>Credits</th>
                    {isAdmin && <th style={{ padding: '12px 8px', textAlign: 'right' }}>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {courses.map(c => (
                    <tr key={c.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px 8px', fontWeight: 600 }}>#{c.id}</td>
                      <td style={{ padding: '12px 8px', fontWeight: 500 }}>{c.name}</td>
                      <td style={{ padding: '12px 8px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '12px', background: '#f0fdf4', color: '#166534', fontSize: '13px', fontWeight: 600 }}>
                          {c.credits} Credits
                        </span>
                      </td>
                      {isAdmin && (
                        <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                          <button onClick={() => handleEditCourse(c)} style={{ marginRight: '8px', padding: '4px 8px', background: '#f1f5f9', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                          <button onClick={() => handleDeleteCourse(c.id)} style={{ padding: '4px 8px', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                        </td>
                      )}
                    </tr>
                  ))}
                  {courses.length === 0 && (
                    <tr><td colSpan={isAdmin ? 4 : 3} style={{ textAlign: 'center', padding: '24px', color: '#94a3b8' }}>No courses found in Database.</td></tr>
                  )}
                </tbody>
              </table>
            )}
          </div>

          {/* Form Side Panel for ADMIN */}
          {isAdmin && (
            <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', height: 'fit-content' }}>
              <h3 style={{ marginTop: 0, fontSize: '18px' }}>{editingCourseId ? 'Edit Course' : 'Add New Course'}</h3>
              <form onSubmit={handleSaveCourse}>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: '#475569', marginBottom: '4px' }}>Course Title</label>
                  <input
                    type="text"
                    required
                    value={courseForm.name}
                    onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                    placeholder="e.g. Microservices Architecture"
                  />
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: '#475569', marginBottom: '4px' }}>Credits</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    required
                    value={courseForm.credits}
                    onChange={(e) => setCourseForm({ ...courseForm, credits: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                  />
                </div>
                <button
                  type="submit"
                  style={{ width: '100%', padding: '10px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
                >
                  {editingCourseId ? 'Update Course' : 'Save Course'}
                </button>
                {editingCourseId && (
                  <button
                    type="button"
                    onClick={() => { setEditingCourseId(null); setCourseForm({ name: '', credits: 3 }); }}
                    style={{ width: '100%', padding: '8px', marginTop: '8px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                  >
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
