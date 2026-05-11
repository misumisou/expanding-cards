// 모든 패널 선택 >> 배열 (panels)
const panels = document.querySelectorAll(".panel");

// for (let i = 0; i < panels.length; i++) {
//   panels[i].addEventListener("click", () => {
//     alert("클릭!");
//   });
// }
panels.forEach((panel) => {
  panel.addEventListener("click", () => {
    //다른곳에 있는 active클래스 제거
    removeActives();
    panel.classList.add("active"); // active 클래스 추가
  });
});

function removeActives() {
  // 모든 패널의 active 클래스 제거
  panels.forEach((panel) => {
    panel.classList.remove("active");
  });
}
