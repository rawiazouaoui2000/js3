


let n1 = Number(prompt("Enter la note 1"));
let n2 = Number(prompt("Enter la note 2"));
let n3 = Number(prompt("Enter la note 3"));
let n4 = Number(prompt("Enter la note 4"));
let n5 = Number(prompt("Enter la note 5"));
let n6 = Number(prompt("Enter la note 6"));


let moyenne = (n1 + n2 + n3 + n4 + n5 + n6) / 6;
console.log("La moyenne est :", moyenne);


if (moyenne >= 10) {
  console.log("ناجح ");
} else {
  console.log("راسب ");
}


switch (true) {
  case moyenne < 10:
    console.log("راسب ");
    break;

  case moyenne <= 12:
    console.log("مقبول");
    break;

  case moyenne <= 14:
    console.log("جيد");
    break;

  case moyenne <= 16:
    console.log("جيد جدًا");
    break;

  case moyenne > 16:
    console.log("ممتاز");
    break;
}