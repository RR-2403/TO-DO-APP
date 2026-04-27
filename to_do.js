let input = document.getElementById("input");
let Sbtn = document.getElementById("submitbtn");
let list = document.querySelector("ul");

Sbtn.addEventListener("click", function () {
  if (input.value.trim() == " " || input.value.trim() == "") {
    alert("Please enter a task");
    return (input.value = "");
  }
  let li = document.createElement("li");
  let span = document.createElement("span");
  let done = document.createElement("button");
  let del = document.createElement("button");
  span.classList.add("text-wrapper");
  done.classList.add("btn", "btn-outline-success");
  del.classList.add("btn", "btn-outline-danger");
  span.textContent = input.value;
  done.textContent = "Done";
  del.textContent = "Delete";
  li.append(span, done, del);
  list.append(li);
  input.value = "";
  del.addEventListener("click", function () {
    li.remove();
  });
  done.addEventListener("click", function () {
    span.style.textDecoration = "line-through";
  });
});
