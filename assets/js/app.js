let baseURl = "https://jsonplaceholder.typicode.com";

const cl = console.log;

const postForm = document.getElementById("postForm");
const title = document.getElementById("title");
const body = document.getElementById("body");
const userid = document.getElementById("userid");
const cardContainer = document.getElementById("cardContainer");
const editButton = document.getElementById("editButton");
const updateButton = document.getElementById("updateButton");

let postArr = [];

function fetchPost(ele) {
  let xhr = new XMLHttpRequest();

  let postURL = `${baseURl}/posts`;
  xhr.open("GET", postURL);
  xhr.send(null);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      postArr = JSON.parse(xhr.response);

      creatCard(postArr);
    }
  };
}

fetchPost();

function creatCard(arr) {
  let result = "";

  arr.forEach((ele) => {
    result += `
  <div class="col-md-4  mb-4" id=${ele.id}>
    <div class="card shadow h-100">
      <div class="card-header"><h4>${ele.title}</h4></div>
      <div class="card-body">
        <strong>${ele.body}</strong>
      </div>
      <div class="card-footer d-flex justify-content-between">
        <button class="btn btn-warning" onclick="editBtn(this)">
          <i class="fa-solid fa-pen-to-square"></i>Edit
        </button>
        <button class="btn btn-danger" onclick="deleteBtn(this)">
          <i class="fa-solid fa-trash-can"></i>Delete
        </button>
      </div>
    </div>
</div>
  
  
  `;
  });
  cardContainer.innerHTML = result;
}

function onSubmitHandalar(ele) {
  ele.preventDefault();

  let newObj = {
    userid: userid.value,
    title: title.value,
    body: body.value,
  };

  postArr.push(newObj);

  let xhr = new XMLHttpRequest();
  let postUrl = `${baseURl}/posts`;
  xhr.open("POST", postUrl);
  xhr.send(JSON.stringify(newObj));
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let response = JSON.parse(xhr.response);
      let div = document.createElement("div");
      div.className = "col-md-4 mb-4";
      div.id = response.id;

      div.innerHTML = `
      <div class="card shadow h-100">
  <div class="card-header"><h4>${newObj.title}</h4></div>
  <div class="card-body">
    <strong>${newObj.body}</strong>
  </div>
  <div class="card-footer d-flex justify-content-between">
    <button class="btn btn-warning" onclick="editBtn(this)">
      <i class="fa-solid fa-pen-to-square"></i>Edit
    </button>
    <button class="btn btn-danger" onclick="deleteBtn(this)">
      <i class="fa-solid fa-trash-can"></i>Delete
    </button>
  </div>
</div>
      
`;

      cardContainer.prepend(div);
      postForm.reset();
    }
  };
}

function editBtn(ele) {
  let editId = ele.closest(".col-md-4").id;
  localStorage.setItem("editId", editId);

  let editURL = `${baseURl}/posts/${editId}`;
  let xhr = new XMLHttpRequest();
  xhr.open("Get", editURL);
  xhr.send(null);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let editObj = JSON.parse(xhr.response);

      title.value = editObj.title;
      body.value = editObj.body;

      editButton.classList.add("d-none");
      updateButton.classList.remove("d-none");
    }
  };
}

function updateUser(ele) {
  let updateId = localStorage.getItem("editId");
  let updateUrl = `${baseURl}/posts/${updateId}`;

  let updObj = {
    title: title.value,
    body: body.value,
    userId: userid.value,
  };

  let xhr = new XMLHttpRequest();
  xhr.open("PUT", updateUrl);
  xhr.send(JSON.stringify(updObj));
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let div = document.getElementById(updateId);
      let h4 = div.querySelector(".card-header h4");
      let strong = div.querySelector(".card-body strong");

      h4.innerText = updObj.title;
      strong.innerText = updObj.body;

      editButton.classList.remove("d-none");
      updateButton.classList.add("d-none");
    }
  };
}

function deleteBtn(ele) {
  let deleteId = ele.closest(".col-md-4").id;
  let deleteUrl = `${baseURl}/posts/${deleteId}`;

  let xhr = new XMLHttpRequest();
  xhr.open("DELETE", deleteUrl);
  xhr.send(null);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      ele.closest(".col-md-4").remove();
    }
  };
}

postForm.addEventListener("submit", onSubmitHandalar);
updateButton.addEventListener("click", updateUser);
