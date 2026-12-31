/* =====================================================================
   Edabit checkpoint · checkpoint.js
   Type under each slot. The step numbers match the guide.
   Some code is switched off. To switch it on, delete the slash-star line
   above it and the line with the star and slash below it.
   ===================================================================== */

// ---------------------------------------------------------------------
// LEVEL 1: BITWISE OPERATIONS
// ---------------------------------------------------------------------

// ===== STEP 1a: compare the columns by hand =====
console.log("===== 1a: 5 and 3 =====");

console.log(5 & 3); // 1
console.log(5 | 3); // 7
console.log(5 ^ 3); // 6

// ===== STEP 1b: fill in the 3 machines =====
console.log("===== 1b: Bitwise Operations =====");

function bitwiseAND(n1, n2) {
  return n1 & n2;
}

function bitwiseOR(n1, n2) {
  return n1 | n2;
}

function bitwiseXOR(n1, n2) {
  return n1 ^ n2;
}

console.log(`AND: ${bitwiseAND(7, 12)}`);
console.log(`OR: ${bitwiseOR(7, 12)}`);
console.log(`XOR: ${bitwiseXOR(7, 12)}`);

// ---------------------------------------------------------------------
// LEVEL 2: A REDUNDANT FUNCTION
// ---------------------------------------------------------------------

// ===== STEP 2a: the greeting machine =====
console.log("===== 2a: the greeting machine =====");

// My guess:
//

function makeGreeter(name) {
  return function () {
    return `Karibu ${name}`;
  };
}
const greetAmina = makeGreeter("Amina");
const greetBrian = makeGreeter("Brian");
console.log(greetBrian());
console.log(greetAmina());

// ===== STEP 2b: fill in the machine =====
console.log("===== 2b: A Redundant Function =====");

function redundant(str) {}

function redundant(str) {
  return function () {
    return str;
  };
}
const f1 = redundant("apple");
console.log(f1());
const f2 = redundant("pear");
console.log(f2());

// ---------------------------------------------------------------------
// LEVEL 3: GET NOTES DISTRIBUTION
// ---------------------------------------------------------------------

// The students from the project. Already written for you.
const students = [
  { name: "Steve", notes: [5, 5, 3, -1, 6] },
  { name: "John", notes: [3, 2, 5, 0, -3] },
];

// ===== STEP 3a: print each student's name =====
console.log("===== 3a: the names =====");

// ===== STEP 3b: print only Steve's valid grades =====
console.log("===== 3b: Steve's valid grades =====");

const steve = students[0];
const validNotes = [1, 2, 3, 4, 5];

for (const note of steve.notes) {
  if (validNotes.includes(note)) {
    console.log(note);
  }
}

// ===== STEP 3c: count Steve's valid grades =====
console.log("===== 3c: Steve's tally =====");

const steveTally = {};
for (const note of steve.notes) {
  if (validNotes.includes(note)) {
    if (steveTally[note] === undefined) {
      steveTally[note] = 1;
    } else {
      steveTally[note]++;
    }
  }
}
console.log(steveTally);

// ===== STEP 3d: fill in the machine, for every student =====
console.log("===== 3d: Get Notes Distribution =====");

function getNotesDistribution(students) {
  const validNotes = [1, 2, 3, 4, 5];
  const tally = {};
  for (const student of students) {
    for (const note of student.notes) {
      if (validNotes.includes(note)) {
        if (tally[note] === undefined) {
          tally[note] = 1;
        } else {
          tally[note]++;
        }
      }
    }
  }
  return tally;
}
console.log(getNotesDistribution(students));
