class Student {
  #g1 = 0;
  #g2 = 0;
  #g3 = 0;
  #attendance = 0;

  constructor(name, g1, g2, g3, attendance) {
    this.name = name;
    this.g1 = g1;
    this.g2 = g2;
    this.g3 = g3;
    this.attendance = attendance;
  }

  get g1() {
    return this.#g1;
  }

  set g1(value) {
    if (value === "" || Number(value) < 0 || Number(value) > 100) {
      throw new Error("خطأ: الدرجة الأولى يجب أن تكون بين 0 و 100 ولا تُترك فارغة.");
    }
    this.#g1 = Number(value);
  }

  get g2() {
    return this.#g2;
  }

  set g2(value) {
    if (value === "" || Number(value) < 0 || Number(value) > 100) {
      throw new Error("خطأ: الدرجة الثانية يجب أن تكون بين 0 و 100 ولا تُترك فارغة.");
    }
    this.#g2 = Number(value);
  }

  get g3() {
    return this.#g3;
  }

  set g3(value) {
    if (value === "" || Number(value) < 0 || Number(value) > 100) {
      throw new Error("خطأ: الدرجة الثالثة يجب أن تكون بين 0 و 100 ولا تُترك فارغة.");
    }
    this.#g3 = Number(value);
  }

  get attendance() {
    return this.#attendance;
  }

  set attendance(value) {
    if (value === "" || Number(value) < 0 || Number(value) > 100) {
      throw new Error("خطأ: نسبة الحضور يجب أن تكون بين 0 و 100 ولا تُترك فارغة.");
    }
    this.#attendance = Number(value);
  }

  getAverage() {
    return (this.#g1 + this.#g2 + this.#g3) / 3;
  }
}

const studentsList = [];

const nameInput = document.getElementById("studentName");
const sub1Input = document.getElementById("sub1");
const sub2Input = document.getElementById("sub2");
const sub3Input = document.getElementById("sub3");
const attInput = document.getElementById("attendance");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

addBtn.onclick = function () {
  errorBox.innerHTML = "";

  try {
    const name = nameInput.value.trim();
    if (name === "") {
      throw new Error("خطأ: برجاء إدخال اسم الطالب.");
    }

    const newStudent = new Student(
      name,
      sub1Input.value,
      sub2Input.value,
      sub3Input.value,
      attInput.value
    );

    studentsList.push(newStudent);

    studentsBox.innerHTML += `
      <div class="student-item">
        ${newStudent.name} - المتوسط: ${newStudent.getAverage().toFixed(1)} - الحضور: ${newStudent.attendance}%
      </div>
    `;

    nameInput.value = "";
    sub1Input.value = "";
    sub2Input.value = "";
    sub3Input.value = "";
    attInput.value = "";
  } catch (error) {
    errorBox.innerHTML = `<div class="error-msg">${error.message}</div>`;
  }
};

mercyBtn.onclick = function () {
  const strugglingStudents = studentsList.filter((student) => {
    const avg = student.getAverage();
    return avg >= 40 && avg <= 49;
  });

  const upgradedAverages = strugglingStudents.map((student) => {
    return student.getAverage() + 5;
  });

  const totalUpgraded = upgradedAverages.reduce((sum, avg) => sum + avg, 0);

  let finalAverage = 0;
  if (strugglingStudents.length > 0) {
    finalAverage = totalUpgraded / strugglingStudents.length;
  }

  const namesText = strugglingStudents.length > 0
    ? strugglingStudents.map((student) => student.name).join("، ")
    : "لا يوجد";

  reportBox.innerHTML = `
    <p><strong>عدد الطلاب المتعثرين:</strong> ${strugglingStudents.length}</p>
    <p><strong>أسماء الطلاب المتعثرين:</strong> ${namesText}</p>
    <p><strong>المتوسط العام بعد الرأفة:</strong> ${finalAverage.toFixed(1)}</p>
  `;
};
