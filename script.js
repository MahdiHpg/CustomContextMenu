let $ = document;

let container = $.getElementsByClassName("container")[0];
let ulMenus = $.getElementsByClassName("menus")[0];

let menuList = [
  { id: 1, title: "اشتراک‌گذاری", icon: "" },
  { id: 2, title: "تغییر نام", icon: "" },
  { id: 3, title: "کپی لینک", icon: "" },
  { id: 4, title: "کپی به", icon: "" },
  { id: 5, title: "انتقال به", icon: "" },
  { id: 6, title: "دانلود", icon: "" },
  { id: 1, title: "حذف", icon: "" },
];

(function createUlChilds() {
  menuList.forEach((item) => {
    let li = $.createElement("li");
    let spanIcon = $.createElement("span");
    let spanTitle = $.createElement("span");

    spanTitle.innerHTML = item.title;
    spanIcon.innerHTML = item.icon;

    li.append(spanIcon, spanTitle);

    li.addEventListener("click", () => {
      alert(item.title);
    });

    ulMenus.appendChild(li);
  });
})();

function contextHandler(e) {
  e.preventDefault();
  if (container.style.display === "none") {
    container.style.left = e.pageX + "px";
    container.style.top = e.pageY + "px";
    container.style.display = "block";
  } else {
    container.style.left = e.pageX + "px";
    container.style.top = e.pageY + "px";
  }
}
function clickContextHandler(e) {
  container.style.display = "none";
}
function keyDownContextHandler(e) {
  if (e.keyCode === 27) {
    container.style.display = "none";
  }
}

$.body.addEventListener("contextmenu", contextHandler);
$.body.addEventListener("click", clickContextHandler);
$.body.addEventListener("keydown", keyDownContextHandler);
