import { groupName } from "../../utils/studentGroup";

// Pasfoto, nama, dan kelompok. Tanpa foto tampil siluet.
function StudentCell({ student }) {
  return (
    <div className="student-cell">
      {student.photoUrl ? (
        <img
          className="student-photo"
          src={student.photoUrl}
          alt={`Photo of ${student.name}`}
          width="48"
          height="64"
          loading="lazy"
        />
      ) : (
        <svg className="student-photo" viewBox="0 0 48 64" role="img" aria-label="No photo yet">
          <circle cx="24" cy="24" r="11" />
          <path d="M5 64c0-14 8-23 19-23s19 9 19 23z" />
        </svg>
      )}
      <div>
        <p className="student-name">{student.name}</p>
        <p className="student-group">{groupName(student)}</p>
      </div>
    </div>
  );
}

export default StudentCell;
