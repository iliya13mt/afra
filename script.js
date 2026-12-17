
lucide.createIcons();

// انتخاب موضوع پرونده
const options = document.querySelectorAll(".case-option");
const selectedType = document.getElementById("selectedType");
const startButton = document.getElementById("startCase");
const notice = document.getElementById("notice");

let currentType = "خانواده";

options.forEach(option => {
  option.addEventListener("click", () => {
    options.forEach(item => item.classList.remove("selected"));

    option.classList.add("selected");

    currentType = option.dataset.type;
    selectedType.textContent =
      option.textContent.trim();
  });
});

// شروع فرایند ایجاد پرونده
startButton.addEventListener("click", () => {
  notice.textContent =
    `موضوع «${currentType}» انتخاب شد. مرحله بعدی در نسخه کامل سامانه باید فرم ثبت اطلاعات پرونده باشد.`;

  notice.style.color = "#f0d7a7";

  startButton.innerHTML =
    'موضوع انتخاب شد <i data-lucide="check-circle"></i>';

  lucide.createIcons();
});

// منوی موبایل
const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// DARK MODE

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// خواندن تم ذخیره‌شده
const savedTheme = localStorage.getItem("dadgostar-theme");

// اعمال تم اولیه
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
}

// تغییر آیکون
function updateThemeIcon() {
  const isDark = body.classList.contains("dark-mode");

  themeToggle.innerHTML = isDark
    ? '<i data-lucide="sun"></i>'
    : '<i data-lucide="moon"></i>';

  themeToggle.setAttribute(
    "aria-label",
    isDark ? "فعال کردن حالت روشن" : "فعال کردن حالت تاریک"
  );

  lucide.createIcons();
}

updateThemeIcon();

// تغییر تم با کلیک
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  const isDark = body.classList.contains("dark-mode");

  localStorage.setItem(
    "dadgostar-theme",
    isDark ? "dark" : "light"
  );

  updateThemeIcon();
});
