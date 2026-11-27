

"use strict";

const studentsList = [];

class Student {

    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || name.trim() === "") {
            throw new Error("من فضلك اكتبي اسم الطالب");
        }

        this.#name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set grade1(value) {
        value = Number(value);

        if (!Number.isFinite(value) || value < 0 || value > 100) {
            throw new Error("درجة تطبيقات وبرمجة الحاسب يجب أن تكون من 0 إلى 100");
        }

        this.#grade1 = value;
    }

    set grade2(value) {
        value = Number(value);

        if (!Number.isFinite(value) || value < 0 || value > 100) {
            throw new Error("درجة أساليب كمية يجب أن تكون من 0 إلى 100");
        }

        this.#grade2 = value;
    }

    set grade3(value) {
        value = Number(value);

        if (!Number.isFinite(value) || value < 0 || value > 100) {
            throw new Error("درجة تحليل وتصميم النظم يجب أن تكون من 0 إلى 100");
        }

        this.#grade3 = value;
    }

    set attendance(value) {
        value = Number(value);

        if (!Number.isFinite(value) || value < 0 || value > 100) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }

        this.#attendance = value;
    }

    get name() {
        return this.#name;
    }

    get grade1() {
        return this.#grade1;
    }

    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const studentsTableBody = document.getElementById("studentsTableBody");

const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");

const committeeBtn = document.getElementById("committeeBtn");
const committeeReport = document.getElementById("committeeReport");

function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.remove("d-none");

    successMessage.classList.add("d-none");
}

function showSuccess(message) {

    successMessage.textContent = message;

    successMessage.classList.remove("d-none");

    errorMessage.classList.add("d-none");
}

function hideMessages() {

    errorMessage.classList.add("d-none");

    successMessage.classList.add("d-none");
}

function displayStudents() {

    studentsTableBody.innerHTML = "";

    if (studentsList.length === 0) {

        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4">
                    لا يوجد طلاب مسجلون حتى الآن.
                </td>
            </tr>
        `;

        return;
    }

    studentsList.forEach((student, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            student.name,
            student.grade1,
            student.grade2,
            student.grade3,
            student.average.toFixed(2),
            student.attendance + "%"
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        studentsTableBody.appendChild(row);
    });
}

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    hideMessages();

    try {

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();

        studentForm.reset();

        committeeReport.textContent = "سيظهر التقرير النهائي هنا.";

        showSuccess("تمت إضافة الطالب بنجاح");

        console.log("تمت إضافة الطالب:", student);

    } catch (error) {

        showError(error.message);

        console.log("حدث خطأ:", error.message);
    }
});

studentForm.addEventListener("reset", function() {

    hideMessages();

});

committeeBtn.addEventListener("click", function() {

    const eligibleStudents = studentsList.filter(student =>
        student.average >= 40 && student.average <= 49
    );

    if (eligibleStudents.length === 0) {

        committeeReport.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب مستحقون للجنة الرأفة حاليًا.
            </div>
        `;

        console.log("لا يوجد طلاب مستحقون للرأفة");

        return;
    }

    const adjustedStudents = eligibleStudents.map(student => ({

        name: student.name,

        oldAverage: student.average,

        newAverage: student.average + 5

    }));

    const totalAdjusted = adjustedStudents.reduce(
        (sum, student) => sum + student.newAverage,
        0
    );

    const finalAverage = totalAdjusted / adjustedStudents.length;

    const table = document.createElement("table");

    table.className = "table table-bordered text-center";

    const thead = document.createElement("thead");

    thead.innerHTML = `
        <tr>
            <th>اسم الطالب</th>
            <th>المتوسط قبل الرأفة</th>
            <th>المتوسط بعد الرأفة</th>
        </tr>
    `;

    const tbody = document.createElement("tbody");

    adjustedStudents.forEach(student => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");

        nameCell.textContent = student.name;

        const oldAverageCell = document.createElement("td");

        oldAverageCell.textContent = student.oldAverage.toFixed(2);

        const newAverageCell = document.createElement("td");

        newAverageCell.textContent = student.newAverage.toFixed(2);

        row.appendChild(nameCell);

        row.appendChild(oldAverageCell);

        row.appendChild(newAverageCell);

        tbody.appendChild(row);
    });

    table.appendChild(thead);

    table.appendChild(tbody);

    const tableContainer = document.createElement("div");

    tableContainer.className = "table-responsive";

    tableContainer.appendChild(table);

    committeeReport.innerHTML = "";

    committeeReport.appendChild(tableContainer);

    const count = document.createElement("p");

    count.textContent =
        "عدد الطلاب المستحقين: " + adjustedStudents.length;

    const average = document.createElement("p");

    average.textContent =
        "متوسط الدرجات بعد الرأفة: " + finalAverage.toFixed(2);

    committeeReport.appendChild(count);

    committeeReport.appendChild(average);

    console.log("تقرير لجنة الرأفة:", adjustedStudents);
});

displayStudents();

console.log("تم تشغيل السجل الأكاديمي بنجاح");
