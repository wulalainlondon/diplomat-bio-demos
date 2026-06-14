const years = {
  "1950s": {
    title: "出生於台南",
    text: "成長於重視教育與責任的家庭，青年時期即對語言與國際新聞產生興趣。",
  },
  1973: {
    title: "進入外交體系",
    text: "通過考試後投入外交工作，從資料整理、會務協調與外賓接待累積實務經驗。",
  },
  1988: {
    title: "派駐歐洲",
    text: "負責政經觀察、僑務聯繫與文化交流，在不同城市建立長期友誼與合作基礎。",
  },
  2006: {
    title: "推動文化外交",
    text: "協助策劃展覽、講座與城市交流，讓更多國際朋友透過具體經驗認識台灣。",
  },
};

const regions = {
  asia: {
    label: "亞洲",
    title: "區域合作與青年交流",
    text: "參與區域交流、青年訪問與僑界活動，在熟悉的文化脈絡裡建立跨國合作基礎。",
  },
  europe: {
    label: "歐洲",
    title: "文化展演與城市外交",
    text: "透過展覽、演講、城市拜會與學術合作，讓台灣的文化與專業被更多朋友看見。",
  },
  america: {
    label: "北美",
    title: "智庫拜會與公共外交",
    text: "參與智庫對話、僑社聯繫與公共演講，整理台灣觀點並促進不同社群之間的理解。",
  },
};

document.querySelectorAll(".year-tab").forEach((button) => {
  button.addEventListener("click", () => {
    const item = years[button.dataset.year];
    document.querySelectorAll(".year-tab").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#yearLabel").textContent = button.dataset.year;
    document.querySelector("#yearTitle").textContent = item.title;
    document.querySelector("#yearText").textContent = item.text;
  });
});

document.querySelectorAll(".map-dot").forEach((button) => {
  button.addEventListener("click", () => {
    const item = regions[button.dataset.region];
    document.querySelectorAll(".map-dot").forEach((dot) => dot.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#regionLabel").textContent = item.label;
    document.querySelector("#regionTitle").textContent = item.title;
    document.querySelector("#regionText").textContent = item.text;
  });
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".library-item").forEach((item) => {
      item.hidden = filter !== "all" && item.dataset.type !== filter;
    });
  });
});

const dialog = document.querySelector("#archiveDialog");
const dialogTitle = document.querySelector("#dialogTitle");

document.querySelectorAll(".library-item").forEach((item) => {
  item.addEventListener("click", () => {
    dialogTitle.textContent = item.dataset.title;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  dialog.close();
});
