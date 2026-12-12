// Mobile menu toggle & active nav highlight
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Courses data & fee structure reference note
const feeReferenceNote = "Fee structure details are referred via the fee portal or admission desk.";

const courses = [
  {
    id: "cse",
    title: "B.Tech — Computer Science & Engineering (CSE)",
    type: "ug",
    badge: "B.Tech (UG)",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Mathematics & eligible subjects",
    desc: "Core programming, data structures, algorithms, databases, and lab work."
  },
  {
    id: "aids",
    title: "B.Tech — AI & Data Science",
    type: "ug",
    badge: "B.Tech (UG)",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Mathematics & eligible subjects",
    desc: "Data fundamentals, analytics basics, machine learning concepts, and lab sessions."
  },
  {
    id: "aiml",
    title: "B.Tech — AI & Machine Learning",
    type: "ug",
    badge: "B.Tech (UG)",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Mathematics & eligible subjects",
    desc: "Machine learning concepts, practical model work, and lab sessions."
  },
  {
    id: "it",
    title: "B.Tech — Information Technology (IT)",
    type: "ug",
    badge: "B.Tech (UG)",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Mathematics & eligible subjects",
    desc: "Computer networks, software systems, application basics, and practical labs."
  },
  {
    id: "ce-me",
    title: "B.Tech — Civil & Mechanical Engineering",
    type: "ug",
    badge: "B.Tech (UG)",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Mathematics & eligible subjects",
    desc: "Core engineering topics with workshop and laboratory sessions."
  },
  {
    id: "pg",
    title: "MCA / M.Tech / MBA",
    type: "pg",
    badge: "Postgraduate",
    duration: "2 Years",
    eligibility: "Relevant bachelor's/engineering degree as applicable",
    desc: "Postgraduate programs in computing, technical specialization, and management."
  }
];

const coursesGrid = document.getElementById("coursesGrid");
const filterBtns = document.querySelectorAll("#courseFilters .filter-btn");
const stuCourse = document.getElementById("stuCourse");

// Modal elements
const courseModal = document.getElementById("courseModal");
const modalClose = document.getElementById("modalClose");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalApplyBtn = document.getElementById("modalApplyBtn");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalDuration = document.getElementById("modalDuration");
const modalEligibility = document.getElementById("modalEligibility");
const modalFeeRef = document.getElementById("modalFeeRef");

let selectedCourse = null;

function openModal(course) {
  selectedCourse = course;
  modalBadge.textContent = course.badge;
  modalTitle.textContent = course.title;
  modalDesc.textContent = course.desc;
  modalDuration.textContent = course.duration;
  modalEligibility.textContent = course.eligibility;
  modalFeeRef.textContent = feeReferenceNote;

  courseModal.classList.add("open");
  courseModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  courseModal.classList.remove("open");
  courseModal.setAttribute("aria-hidden", "true");
}

function selectCourseOption(title) {
  const prefix = title.split("—")[0].trim().toLowerCase();
  const matched = Array.from(stuCourse.options).find((opt) =>
    opt.value.toLowerCase().includes(prefix)
  );
  if (matched) {
    stuCourse.value = matched.value;
  }
}

function renderCourses(filter = "all") {
  coursesGrid.innerHTML = "";
  const list = filter === "all"
    ? courses
    : courses.filter((item) => item.type === filter);

  list.forEach((course) => {
    const card = document.createElement("article");
    card.className = "info-card";
    card.innerHTML = `
      <div>
        <span class="pill-badge">${course.badge}</span>
        <h3>${course.title}</h3>
        <p>${course.desc}</p>
        <p><strong>Duration:</strong> ${course.duration}</p>
        <p><strong>Fee Reference:</strong> Referred via fee portal / admission desk</p>
      </div>
      <div class="btn-group">
        <button type="button" class="btn btn-light btn-sm detail-btn">Details</button>
        <a href="#admission" class="btn btn-primary btn-sm apply-btn">Apply Now</a>
      </div>
    `;

    card.querySelector(".detail-btn").addEventListener("click", () => openModal(course));
    card.querySelector(".apply-btn").addEventListener("click", () => selectCourseOption(course.title));

    coursesGrid.appendChild(card);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCourses(btn.dataset.filter);
  });
});

modalClose.addEventListener("click", closeModal);
modalCloseBtn.addEventListener("click", closeModal);
courseModal.addEventListener("click", (e) => {
  if (e.target === courseModal) closeModal();
});

modalApplyBtn.addEventListener("click", () => {
  if (selectedCourse) {
    selectCourseOption(selectedCourse.title);
  }
  closeModal();
  document.getElementById("admission").scrollIntoView({ behavior: "smooth" });
});

// Hide broken image icon if image file is not placed yet
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => {
    img.style.display = "none";
  });
});

// Admission form validation
const admissionForm = document.getElementById("admissionForm");
const formSuccess = document.getElementById("formSuccess");

admissionForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("stuName").value.trim();
  const phone = document.getElementById("stuPhone").value.trim();
  const email = document.getElementById("stuEmail").value.trim();
  const course = stuCourse.value;

  const errName = document.getElementById("errName");
  const errPhone = document.getElementById("errPhone");
  const errEmail = document.getElementById("errEmail");

  errName.textContent = "";
  errPhone.textContent = "";
  errEmail.textContent = "";
  formSuccess.textContent = "";

  let ok = true;
  if (name.length < 2) {
    errName.textContent = "Please enter your name.";
    ok = false;
  }
  if (phone.replace(/\D/g, "").length < 10) {
    errPhone.textContent = "Please enter a valid 10-digit phone number.";
    ok = false;
  }
  if (!email.includes("@") || !email.includes(".")) {
    errEmail.textContent = "Please enter a valid email address.";
    ok = false;
  }

  if (!ok) return;

  formSuccess.textContent = `Enquiry noted for ${name} — ${course}.`;
  admissionForm.reset();
});

renderCourses("all");