// Student ID Card Generator
const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const schoolNameInput = document.getElementById("schoolName");
const courseInput = document.getElementById("course");

const formMessage = document.getElementById("formMessage");
const cardResult = document.getElementById("cardResult");
const cardStudentName = document.getElementById("cardStudentName");
const cardSchoolName = document.getElementById("cardSchoolName");
const cardCourse = document.getElementById("cardCourse");

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Trim whitespace so fields containing only spaces count as empty.
    const studentName = studentNameInput.value.trim();
    const schoolName = schoolNameInput.value.trim();
    const course = courseInput.value.trim();

    // Hide the card and show an error if any required field is empty.
    if (!studentName || !schoolName || !course) {
        cardResult.hidden = true;
        formMessage.textContent =
            "Please fill in all required fields before generating your student card.";
        return;
    }

    // Display the information entered by the user.
    cardStudentName.textContent = studentName;
    cardSchoolName.textContent = schoolName;
    cardCourse.textContent = course;

    // Clear previous errors and display the completed card.
    formMessage.textContent = "";
    cardResult.hidden = false;
});
