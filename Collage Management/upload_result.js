function calculateAverage() {
    let subjects = document.getElementsByName('marks[]');
    let total = 0;
    let count = 0;
    
    for (let i = 0; i < subjects.length; i++) {
        if (subjects[i].value) {
            total += parseFloat(subjects[i].value);
            count++;
        }
    }
    
    let average = count > 0 ? (total / count).toFixed(2) : 0;
    document.getElementById('average_marks').value = average;
}

function saveResult() {
    let studentName = document.getElementById('student_name').value;
    let rollNumber = document.getElementById('roll_number').value;
    let subjects = document.getElementsByName('marks[]');
    let subjectData = [];
    
    for (let i = 0; i < subjects.length; i++) {
        subjectData.push({
            subject: subjects[i].previousSibling.textContent.trim(),
            marks: subjects[i].value
        });
    }
    
    let averageMarks = document.getElementById('average_marks').value;
    let resultPDF = document.getElementById('result_pdf').files[0];
    
    let resultData = {
        studentName: studentName,
        rollNumber: rollNumber,
        subjects: subjectData,
        averageMarks: averageMarks,
        resultPDF: resultPDF ? URL.createObjectURL(resultPDF) : ''
    };
    
    localStorage.setItem('studentResult', JSON.stringify(resultData));
    displayResult();
}

function displayResult() {
    let resultData = JSON.parse(localStorage.getItem('studentResult'));
    if (resultData) {
        let resultContainer = document.getElementById('result_container');
        resultContainer.innerHTML = `
            <h2>Student Result</h2>
            <p><strong>Name:</strong> ${resultData.studentName}</p>
            <p><strong>Roll Number:</strong> ${resultData.rollNumber}</p>
            <h3>Subjects and Marks</h3>
            <ul>
                ${resultData.subjects.map(sub => `<li>${sub.subject}: ${sub.marks}</li>`).join('')}
            </ul>
            <p><strong>Average Marks:</strong> ${resultData.averageMarks}</p>
            ${resultData.resultPDF ? `<p><a href="${resultData.resultPDF}" target="_blank">View Result PDF</a></p>` : ''}
        `;
    }
}

window.onload = function() {
    displayResult();
};
