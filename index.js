let score = 0;

const question1input = prompt(`Who is the best character in Attack on Titan?
[1] Mikasa
[2] Erwin
[3] Levi
`);

const question1 = Number(question1input);
if (Number.isNaN(question1)) {
  alert("You must enter a Number.");
} else if (question1 < 1 || question1 > 3) {
  alert("Your number must be 1, 2, or 3.");
} else if (question1 === 2) {
  score += 1;
  alert("You're absolutely right");
} else {
  alert("no, it's totally erwin");
}

const question2input = prompt(`what is the one piece?
[1] Friends you make along the way
[2] A sea of gold
[3] The strongest devil fruit
`);

const question2 = Number(question2input);
if (Number.isNaN(question2)) {
  alert("You must enter a Number.");
} else if (question2 < 1 || question2 > 3) {
  alert("Your number must be 1, 2, or 3.");
} else {
  alert("Wrong! the manga is never going to end");
}

const question3input = prompt(`did ash deserve to be a pokemon master?
[1] True
[2] False
`);

const question3 = Number(question3input);
if (Number.isNaN(question3)) {
  alert("You must enter a Number.");
} else if (question3 < 1 || question3 > 2) {
  alert("Your number must be 1, or 2.");
} else if (question3 === 2) {
  score += 1;
  alert("You're right, it took him 25 years");
} else {
  alert("Wrong! it took him 25 years");
}

if (score === 0) {
  alert(
    `it's okay! my questions didn't make any sense. please dont give me an F`,
  );
} else if (score === 3) {
  alert(`this is literally impossible`);
} else {
  alert(`i expected a 0`);
}
