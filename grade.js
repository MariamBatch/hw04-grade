// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";


let message;
switch (grade) {
  case "A":
    message = "ფრიადი!";
    break;
  case "B":
    message = "ძალიან კარგი";
    break;
  case "C":
    message = "კარგი";
    break;
  case "D":
    message = "დამაკმაყოფილებელი";
    break;
  case "E":
    message = "საკმარისი";
    break;
  default:
    message = "ჩაიჭრა, სცადე თავიდან";
}

console.log(`ქულა: ${score}`);
console.log(`შეფასება: ${grade}`);
console.log(`სტატუსი: ${status}`);
console.log(`შეტყობინება: ${message}`);

