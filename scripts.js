const plusBtns = document.querySelectorAll(".plus-btn");

const faqs = document.querySelectorAll(".faq");
const icons = document.querySelectorAll(".icon");

const hideDesc = (index) => {
  faqs.forEach((f, i) => {
    if (i === index) {
      const isWrap = f.classList.contains("wrap");
      if (isWrap) {
        f.classList.remove("wrap");
        icons.forEach((icon, i) => {
          if (i === index) {
            icon.classList.replace("fa-plus", "fa-minus");
          }
        });
      } else {
        f.classList.toggle("wrap");
        icons.forEach((icon, i) => {
          if (i === index) {
            icon.classList.replace("fa-minus", "fa-plus");
          }
        });
      }
    }
  });
};

plusBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => hideDesc(index));
});
