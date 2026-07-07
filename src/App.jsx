import React, { useState } from "react";
import "./App.css";

function App() {
  // ── State ────────────────────────────────────────────────
  const [name,      setName]      = useState("");
  const [regNo,     setRegNo]     = useState("");
  const [course,    setCourse]    = useState("");
  const [date,      setDate]      = useState("");
  const [status,    setStatus]    = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors,    setErrors]    = useState({});

  // ── Validation ───────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!name.trim())   e.name   = "Student name is required.";
    if (!regNo.trim())  e.regNo  = "Register number is required.";
    if (!course)        e.course = "Please select a course.";
    if (!date)          e.date   = "Please pick a date.";
    if (!status)        e.status = "Please select attendance status.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Submit handler ───────────────────────────────────────
  const submitAttendance = () => {
    if (validate()) {
      setSubmitted(true);
    }
  };

  // ── Reset handler ────────────────────────────────────────
  const reset = () => {
    setName("");
    setRegNo("");
    setCourse("");
    setDate("");
    setStatus("");
    setSubmitted(false);
    setErrors({});
  };

  // ── Format date for display ──────────────────────────────
  const formatDate = (d) => {
    if (!d) return "";
    const [y, m, day] = d.split("-");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${parseInt(day, 10)} ${months[parseInt(m, 10) - 1]}, ${y}`;
  };

  // ── Render ───────────────────────────────────────────────
  return (
    <div className="app-wrapper">
      {/* ── Page Header ── */}
      <header className="app-header">
        <span className="portal-label">Faculty Portal</span>
        <h1>Student Attendance</h1>
        <p>Enter student details and record daily attendance status.</p>
      </header>

      {/* ── Form Card ── */}
      <div className="card">
        <div className="card-title">
          <span>Attendance Form</span>
          <span className="subtitle">All fields required</span>
        </div>

        <div className="form-grid">
          {/* Student Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="studentName">
              <span>Student Name</span>
            </label>
            <input
              id="studentName"
              type="text"
              className="form-input"
              placeholder="e.g. Rahul Sharma"
              value={name}
              onChange={(e) => { setName(e.target.value); setErrors(p => ({...p, name: ""})); }}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          {/* Register Number */}
          <div className="form-group">
            <label className="form-label" htmlFor="regNo">
              <span>Register Number</span>
            </label>
            <input
              id="regNo"
              type="text"
              className="form-input"
              placeholder="e.g. 23MCA001"
              value={regNo}
              onChange={(e) => { setRegNo(e.target.value); setErrors(p => ({...p, regNo: ""})); }}
            />
            {errors.regNo && <span className="error-msg">{errors.regNo}</span>}
          </div>

          {/* Course */}
          <div className="form-group">
            <label className="form-label" htmlFor="course">
              <span>Course</span>
            </label>
            <select
              id="course"
              className="form-select"
              value={course}
              onChange={(e) => { setCourse(e.target.value); setErrors(p => ({...p, course: ""})); }}
            >
              <option value="">Select Course</option>
              <option value="BCA">BCA – Bachelor of Computer Applications</option>
              <option value="MCA">MCA – Master of Computer Applications</option>
              <option value="BSc">BSc – Bachelor of Science (CS)</option>
              <option value="MSc">MSc – Master of Science (CS)</option>
              <option value="BE">BE – Bachelor of Engineering</option>
            </select>
            {errors.course && <span className="error-msg">{errors.course}</span>}
          </div>

          {/* Date */}
          <div className="form-group">
            <label className="form-label" htmlFor="attendDate">
              <span>Date</span>
            </label>
            <input
              id="attendDate"
              type="date"
              className="form-input"
              value={date}
              onChange={(e) => { setDate(e.target.value); setErrors(p => ({...p, date: ""})); }}
            />
            {errors.date && <span className="error-msg">{errors.date}</span>}
          </div>

          {/* Attendance Status */}
          <div className="form-group">
            <label className="form-label">
              <span>Attendance Status</span>
            </label>
            <div className="radio-group">
              <div className="radio-option">
                <input
                  type="radio"
                  id="present"
                  name="status"
                  value="Present"
                  checked={status === "Present"}
                  onChange={(e) => { setStatus(e.target.value); setErrors(p => ({...p, status: ""})); }}
                />
                <label htmlFor="present" className="radio-label present">
                  <span className="status-dot" />
                  Present
                </label>
              </div>
              <div className="radio-option">
                <input
                  type="radio"
                  id="absent"
                  name="status"
                  value="Absent"
                  checked={status === "Absent"}
                  onChange={(e) => { setStatus(e.target.value); setErrors(p => ({...p, status: ""})); }}
                />
                <label htmlFor="absent" className="radio-label absent">
                  <span className="status-dot" />
                  Absent
                </label>
              </div>
            </div>
            {errors.status && <span className="error-msg">{errors.status}</span>}
          </div>

          {/* Action Buttons */}
          <div className="btn-row">
            <button id="submitBtn" className="btn btn-primary" onClick={submitAttendance}>
              Submit
            </button>
            <button id="resetBtn" className="btn btn-secondary" onClick={reset}>
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* ── Attendance Summary (Conditional Rendering) ── */}
      {submitted && (
        <div className="card summary-card">
          <div className="card-title">
            <span>Attendance Summary</span>
            <span className="subtitle">Recorded</span>
          </div>

          <div className="summary-list">
            <div className="summary-row">
              <span className="summary-key">Student Name</span>
              <span className="summary-val">{name}</span>
            </div>
            <div className="summary-row">
              <span className="summary-key">Register Number</span>
              <span className="summary-val">{regNo}</span>
            </div>
            <div className="summary-row">
              <span className="summary-key">Course</span>
              <span className="summary-val">{course}</span>
            </div>
            <div className="summary-row">
              <span className="summary-key">Date</span>
              <span className="summary-val">{formatDate(date)}</span>
            </div>
            <div className="summary-row">
              <span className="summary-key">Status</span>
              <span className="summary-val">
                <span className={`status-badge ${status.toLowerCase()}`}>
                  <span className="status-dot" />
                  {status}
                </span>
              </span>
            </div>
          </div>

          {/* Success Banner */}
          <div className="success-banner">
            <span className="check-icon">✓</span>
            <div>
              <div>Attendance recorded successfully for <strong>{name}</strong>.</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
