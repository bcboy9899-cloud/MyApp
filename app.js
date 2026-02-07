const courses = [
  {
    title: "Coaching Conversations",
    track: "leadership",
    lessons: "6 lessons",
  },
  {
    title: "Inclusive Product Strategy",
    track: "product",
    lessons: "5 lessons",
  },
  {
    title: "Data Literacy Essentials",
    track: "data",
    lessons: "7 lessons",
  },
  {
    title: "Leading Hybrid Teams",
    track: "leadership",
    lessons: "4 lessons",
  },
  {
    title: "Experimentation Roadmaps",
    track: "product",
    lessons: "6 lessons",
  },
  {
    title: "Dashboard Storytelling",
    track: "data",
    lessons: "5 lessons",
  },
];

const courseGrid = document.getElementById("courseGrid");
const filters = document.querySelectorAll(".filter");

const renderCourses = (filter) => {
  courseGrid.innerHTML = "";

  const filtered = courses.filter((course) =>
    filter === "all" ? true : course.track === filter
  );

  filtered.forEach((course) => {
    const card = document.createElement("article");
    card.className = "course-card";
    card.innerHTML = `
      <h3>${course.title}</h3>
      <span>${course.lessons}</span>
      <span>Track: ${course.track}</span>
    `;
    courseGrid.appendChild(card);
  });
};

filters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    filters.forEach((button) => button.classList.remove("active"));
    filterButton.classList.add("active");
    renderCourses(filterButton.dataset.filter);
  });
});

renderCourses("all");
