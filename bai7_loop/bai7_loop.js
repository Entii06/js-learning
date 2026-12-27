const students = [
  { name: "Alice", scores: [9, 8, 10], class: "A1" },
  { name: "Bob", scores: [6, 7, 5], class: "A1" },
  { name: "Carol", scores: [8, 8, 9], class: "A2" },
];

const report = (students) => {
  return students
    .map((item) => {
      const sum = item.scores.reduce((acc, point) => {
        return acc + point;
      }, 0);
      const avg = Number((sum / item.scores.length).toFixed(2));
      return { name: item.name, avg };
    })
    .filter((item) => item.avg >= 8)
    .sort((a, b) => b.avg - a.avg);
};

console.log(report(students));
