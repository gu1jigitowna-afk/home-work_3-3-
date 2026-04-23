let input = document.getElementById("input");
let addBtn = document.getElementById("add");
let list = document.getElementById("list");

let allBtn = document.getElementById("all");
let activeBtn = document.getElementById("active");
let completedBtn = document.getElementById("completed");

addBtn.onclick = function () {
  let li = document.createElement("li");
  li.textContent = input.value;

  li.onclick = function () {
    li.classList.toggle("done");
  };

  list.appendChild(li);
  input.value = "";
};

allBtn.onclick = function () {
  let items = document.querySelectorAll("li");
  items.forEach(li => {
    li.style.display = "block";
  });
};

activeBtn.onclick = function () {
  let items = document.querySelectorAll("li");
  items.forEach(li => {
    if (!li.classList.contains("done")) {
      li.style.display = "block";
    } else {
      li.style.display = "none";
    }
  });
};

completedBtn.onclick = function () {
  let items = document.querySelectorAll("li");
  items.forEach(li => {
    if (li.classList.contains("done")) {
      li.style.display = "block";
    } else {
      li.style.display = "none";
    }
  });
};