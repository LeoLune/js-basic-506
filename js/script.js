// 요소 선택하기
const LanguageWrap = document.querySelector(".language-wrap");
// console.log(languagewrap);
const LanguageBtn = LanguageWrap.querySelector("button");
// console.log(languageBtn);

LanguageBtn.addEventListener("click", function () {
  console.log("언어선택 버튼 클릭했습니다!");
});

// // 스터디 알람 모달
// const modal = document.querySelector(".modal");
// const modalClose = document.querySelector(".modal-close");

// const closeModal = () => {
//   modal.classList.add("close");
// };

// modalClose.addEventListener("click", closeModal);
// modal.addEventListener("click", (e) => {
//   if (e.target === modal) closeModal();
// });
