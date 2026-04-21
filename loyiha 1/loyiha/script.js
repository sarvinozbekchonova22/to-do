const addToList = () => {
  const inputValue = document.querySelector(".input-txt").value,
    list = document.createElement("li");
  if (inputValue.length >= 3) {
    list.innerHTML =
      inputValue +
      `<span class="edit" onclick="edit(this.parentElement)"> o'zartirish </span> 
       <span class="done" onclick = "done(this.parentElement)"> bajarildi </span> `;
    document.querySelector(".list").appendChild(list);
    document.querySelector(".input-txt").value = "";
  } else {
    alert("kamida 3 ta harfli so'z kiriting!");
  }
};

const done = (el) => {
  el.style.textDecoration = "line-through";
};

const edit = (el) => {
  let pr = prompt("Nima narsaga o'zgartirmoqchisiz ? ");
  while(pr.length  < 3){
    pr = prompt("Nima narsaga o'zgartirmoqchisiz ? ");
 } 
  el.innerHTML =
    pr +
    `<span class="edit" onclick="edit(this.parentElement)"> o'zartirish </span> 
       <span class="done" onclick = "done(this.parentElement)"> bajarildi </span> `;
   el.style.textDecoration = "none";
};
