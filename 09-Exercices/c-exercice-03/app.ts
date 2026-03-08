interface Student {
  name: string;
  age: number;
  grade: number;
}

const studentYoung: Student = {
  name: "Clem",
  age: 29,
  grade: 95,
};

const studentOld: Student = {
  name: "Toto",
  age: 33,
  grade: 100,
};

console.log(studentYoung);
console.log(studentOld);
