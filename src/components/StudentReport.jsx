import { useState } from "react";
import { useLocation } from "react-router-dom";

const StudentReport = () => {
  const location = useLocation();

  const student = location.state?.student;
  const institute = location.state?.institute;

  // ❗ Safe fallback
  if (!student || !institute) {
    return (
      <div className="container mt-5 text-center">
        <h4>No student data found</h4>
      </div>
    );
  }

  const [isEditing, setIsEditing] = useState(false);

  const [editedStudent, setEditedStudent] = useState({
    ...student,
    psychometric: student.psychometric || {
      skills: [],
      interests: [],
      personality: "",
    },
  });

  // 🔹 Handlers
  const handleChange = (field, value) => {
    setEditedStudent({ ...editedStudent, [field]: value });
  };

  const handlePsychometricChange = (field, value) => {
    setEditedStudent({
      ...editedStudent,
      psychometric: {
        ...editedStudent.psychometric,
        [field]: value,
      },
    });
  };

  const handleSave = () => {
    alert("Student data updated successfully!");
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedStudent(student);
    setIsEditing(false);
  };

  return (
    <div className="main-content-wrapper">
      <div className="container mt-5">
      <h2 className="text-center mb-4">🎓 Student Report</h2>

      {/* ================= Student Details ================= */}
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Student Details</h5>
        </div>

        <div className="card-body">
          <div className="row">

            {/* Left */}
            <div className="col-md-6">
              <label>Name</label>
              <input
                className="form-control mb-2"
                disabled={!isEditing}
                value={editedStudent.name || ""}
                onChange={(e) => handleChange("name", e.target.value)}
              />

              <label>Class</label>
              <input
                className="form-control mb-2"
                disabled={!isEditing}
                value={editedStudent.class || ""}
                onChange={(e) => handleChange("class", e.target.value)}
              />

              <label>Course</label>
              <input
                className="form-control mb-2"
                disabled={!isEditing}
                value={editedStudent.course || ""}
                onChange={(e) => handleChange("course", e.target.value)}
              />
            </div>

            {/* Right */}
            <div className="col-md-6">
              <label>Marks</label>
              <input
                className="form-control mb-2"
                disabled={!isEditing}
                value={editedStudent.marks || ""}
                onChange={(e) => handleChange("marks", e.target.value)}
              />

              <label>Info</label>
              <textarea
                className="form-control mb-2"
                disabled={!isEditing}
                value={editedStudent.info || ""}
                onChange={(e) => handleChange("info", e.target.value)}
              />

              <p><strong>Institute:</strong> {institute.name}</p>
              <p><strong>Coupon Code:</strong> {student.couponCode}</p>
            </div>

          </div>
        </div>
      </div>

      {/* ================= Psychometric ================= */}
      <div className="card mt-4 shadow-sm">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">Psychometric Report</h5>
        </div>

        <div className="card-body">
          <div className="row">

            {/* Skills */}
            <div className="col-md-4">
              <h6>Skills</h6>
              {isEditing ? (
                <textarea
                  className="form-control"
                  value={editedStudent.psychometric.skills.join(", ")}
                  onChange={(e) =>
                    handlePsychometricChange(
                      "skills",
                      e.target.value.split(",")
                    )
                  }
                />
              ) : (
                <ul>
                  {editedStudent.psychometric.skills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Interests */}
            <div className="col-md-4">
              <h6>Interests</h6>
              {isEditing ? (
                <textarea
                  className="form-control"
                  value={editedStudent.psychometric.interests.join(", ")}
                  onChange={(e) =>
                    handlePsychometricChange(
                      "interests",
                      e.target.value.split(",")
                    )
                  }
                />
              ) : (
                <ul>
                  {editedStudent.psychometric.interests.map((i, index) => (
                    <li key={index}>{i}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Personality */}
            <div className="col-md-4">
              <h6>Personality</h6>
              {isEditing ? (
                <textarea
                  className="form-control"
                  value={editedStudent.psychometric.personality}
                  onChange={(e) =>
                    handlePsychometricChange("personality", e.target.value)
                  }
                />
              ) : (
                <p>{editedStudent.psychometric.personality}</p>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* ================= Buttons ================= */}
      <div className="text-center mt-4">
        {!isEditing ? (
          <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
            ✏️ Update Details
          </button>
        ) : (
          <>
            <button className="btn btn-success me-2" onClick={handleSave}>
              💾 Save
            </button>
            <button className="btn btn-secondary" onClick={handleCancel}>
              ❌ Cancel
            </button>
          </>
        )}
      </div>
      </div>
    </div>
  );
};

export default StudentReport;