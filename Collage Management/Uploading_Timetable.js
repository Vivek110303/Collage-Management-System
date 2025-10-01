// Store timetables by department in memory (for demo only)
const timetables = {
    CSE: "No timetable uploaded yet.",
    ECE: "No timetable uploaded yet.",
    ME: "No timetable uploaded yet."
  };
  
  function uploadTimetable() {
    const dept = document.getElementById('admin-dept').value;
    const content = document.getElementById('timetable').value;
  
    if (content.trim() === "") {
      alert("Please enter a timetable before uploading.");
      return;
    }
  
    timetables[dept] = content;
    alert(`Timetable uploaded for ${dept}`);
    document.getElementById('timetable').value = "";
  
    // Update student view if they are on the same dept
    const currentStudentDept = document.getElementById('student-dept').value;
    if (currentStudentDept === dept) {
      showTimetable();
    }
  }
  
  function showTimetable() {
    const dept = document.getElementById('student-dept').value;
    const display = document.getElementById('display-area');
    display.textContent = timetables[dept];
  }
  