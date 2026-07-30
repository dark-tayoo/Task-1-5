function isValidScore(score) {
  return score >= 0 && score <= 100;
}

function calculateAverage(scoreOne, scoreTwo, scoreThree) {
  const total = scoreOne + scoreTwo + scoreThree;
  const average = total / 3;

  return average;
}

function getGrade(average) {
  if (average >= 70) {
    return "A";
  } else if (average >= 60) {
    return "B";
  } else if (average >= 50) {
    return "C";
  } else if (average >= 45) {
    return "D";
  } else {
    return "F";
  }
}

function getResultDescription(average) {
  if (average >= 70) {
    return "Distinction";
  } else if (average >= 45) {
    return "Passed";
  } else {
    return "Failed";
  }
}

function generateStudentReport(studentName, scoreOne, scoreTwo, scoreThree) {
  const scoreOneIsValid = isValidScore(scoreOne);
  const scoreTwoIsValid = isValidScore(scoreTwo);
  const scoreThreeIsValid = isValidScore(scoreThree);

  const allScoresAreValid =
    scoreOneIsValid &&
    scoreTwoIsValid &&
    scoreThreeIsValid;

  if (!allScoresAreValid) {
    console.log("Invalid score entered. for " + studentName );
    return;
  }

  const average = calculateAverage(scoreOne, scoreTwo, scoreThree);
  const grade = getGrade(average);
  const description = getResultDescription(average);

  console.log('Student: ' + studentName);
  console.log('Average: ' + average);
  console.log('Grade: ' + grade);
  console.log('Result: ' + description);
}


generateStudentReport("Ada", 80, 75, 70);
generateStudentReport("Tola", 50, 48, 55);
generateStudentReport("Musa", 30, 400, 35);
generateStudentReport("Jane", 120, 60, 70);


