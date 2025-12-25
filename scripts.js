// const questions = [{
//     id : 1,
//     faq: "Who can use your freight and cargo shipping services?",
//     desc: "In order to ship with DHL Global Forwarding, you need to be a business."
// }]

const plusBtns = document.querySelectorAll(".plus-btn");
// const descs = document.querySelectorAll(".desc");
// const questions = document.querySelectorAll(".question");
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

// const hideDesc = (index) => {
//   faqs.forEach((f, i) => {
//     if (i === index) {
//       f.childNodes.forEach((child, idx) => {
//         if (child.children !== undefined && child.children[idx] === "p.desc") {
//           const desc = child.children[idx];
//           console.log(desc);
//         }
//         // const isIt = child.contains(faq);
//         // if (isIt) {
//         //   faq.classList.toggle("wrap");
//         // }
//       });
//     }
//   });
// };

plusBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => hideDesc(index));
});
