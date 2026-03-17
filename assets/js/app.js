const bodycontrol = document.getElementById("body");
const titlecontrol = document.getElementById("title");
const postform = document.getElementById("postform");
const userIdcontrol = document.getElementById("userId");
const postcontainer = document.getElementById("postcontainer");
const updatebtn = document.getElementById("updatebtn");
const addbtn = document.getElementById("addbtn");


const BASE_URL = `https://jsonplaceholder.typicode.com`;
const POST_URL = `${BASE_URL}/posts`;



function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
       // change 1
       timer: 3000
    })
}

function creatCards(arr) {
    let result = "";
    for (let i = arr.length - 1; i >= 0; i--) {
        result += `<div class="col-md-4 mb-4" id="${arr[i].id}">
      <div class="card h-100">
        <div class="card-header">
          <h3>${arr[i].title.toUpperCase()}</h3>
        </div>

        <div class="card-body">
          <p>${arr[i].body}</p>
          <p><strong>User Id:</strong> ${arr[i].userId}</p>
        </div>

        <div class="card-footer d-flex justify-content-between">
          <button onclick="onEdit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
          <button onclick="onremove(this)" class="btn btn-sm btn-outline-danger">remove</button>
        </div>
      </div>
    </div>`
    }
    postcontainer.innerHTML = result
}



function fetchPosts() {
    spinner.classList.remove("d-none");
    fetch(POST_URL, {
        method: "GET",
        body: null,
        headers: {
            "content-type": "application/json",
            Auth: "Bearer token123"
        }
    })
        .then(res => {
            return res.json()
        })
        .then(data => {
            creatCards(data);

        })
        .catch(err => {
            console.log(err);

        })
        .finally(() => {
            spinner.classList.add("d-none");

        })
}
fetchPosts();


function onsubmithandler(eve) {
    eve.preventDefault();
    let postObj = {
        title: titlecontrol.value,
        body: bodycontrol.value,
        userId: userIdcontrol.value
    }
    const config = {
        method: "POST",
        body: JSON.stringify(postObj),
        headers: {
            "content-type": "application/json",
            Auth: "Token from LS"
        }
    }
    spinner.classList.remove("d-none")

    fetch(POST_URL, config)
        .then(res => {
            return res.json();
        })
        .then((data) => {
            console.log(data);
            postform.reset();
            //create single cards
            let col = document.createElement("div");
            col.className = "col-md-4 mb-4"
            col.id = data.id;
            col.innerHTML = `<div class="card h-100">
        <div class="card-header">
          <h3>${data.title} ${data.id} </h3>
        </div>

        <div class="card-body">
          <p>${data.body}</p>
          <p><strong>UserId:</strong> ${data.userId}</p>
        </div>

        <div class="card-footer d-flex justify-content-between">
          <button onclick="onEdit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
          <button onclick="onremove(this)" class="btn btn-sm btn-outline-danger">remove</button>
        </div>
      </div>`
            postcontainer.prepend(col);
            snackbar("The post is added succesfully", "success")
        })
        .catch(err => {
            console.log(err)
        })
        .finally(() => {
            spinner.classList.add("d-none")
        })
}


function onremove(eve) {
    let remove_id = eve.closest(".col-md-4").id;

    let getconfirm = confirm(`Do you really want to delete this post?`);
    if (getconfirm) {
        let REMOVE_URL = `${BASE_URL}/posts/${remove_id}`;
        fetch(REMOVE_URL, {
            method: "DELETE",
            body: null,
            headers: {
                "content-type": "application/json",
                "auth": "token from local storage"
            }
        })
            .then(res => {
                return res.json()
            })
            .then(data => {
                eve.closest(".col-md-4").remove();
                snackbar("The post is removed succesfully", "success")
            })
            .catch(err => {
                console.log(err);
            })
            .finally(() => {
                spinner.classList.add("d-none");
            })

    }
}

console.log('jj')
function onEdit(eve) {
    let Edit_id = eve.closest(".col-md-4").id;
    localStorage.setItem("Edit_id", Edit_id);
    let EDIT_URL = `${BASE_URL}/posts/${Edit_id}`;
    fetch(EDIT_URL, {
        method: "GET",
        body: null,
        headers: {
            "content-type": "application/json",
            "auth": "token from local storage"
        }
    })
        .then((res) => {
            if (res.ok) {
                return res.json()
            }
        })
        .then((data) => {
            console.log(data)
            titlecontrol.value = data.title;
            bodycontrol.value = data.body;
            userIdcontrol.value = data.userId;
            addbtn.classList.add("d-none");
            updatebtn.classList.remove("d-none");
        })
        .catch(err => {
            console.log(err)
        })
        .finally(() => {
            spinner.classList.add("d-none");
        })
}


function onupdatepost(eve) {
    let UPDATE_ID = localStorage.getItem("Edit_id");
    localStorage.removeItem("Edit_id");
    let UPDATE_OBJ = {
        title: titlecontrol.value,
        body: bodycontrol.value,
        userId: userIdcontrol.value,
        id: UPDATE_ID
    }
    postform.reset();
    let upadte_url = `${BASE_URL}/posts/${UPDATE_ID}`;
    spinner.classList.remove("d-none");
    fetch(upadte_url, {
        method: "PATCH",
        body: JSON.stringify(UPDATE_OBJ),
        headers: {
            "content-type": "application/json",
            "auth": "token from local storage"
        }
    }).then((res) => {
        if (res.ok) {
            return res.json();
        }
    }).
        then((data) => {
            let col = document.getElementById(data.id);
            let h3 = col.querySelector(".card-header h3");
            let p = col.querySelector(".card-body p");
            h3.innerText = data.title;
            p.innerText = data.body;
            addbtn.classList.remove("d-none");
            updatebtn.classList.add("d-none");
            snackbar("The post is updated succesfully", "success");
        }).catch((err) => {
            console.log(err)
        })
        .finally(() => {
            spinner.classList.add("d-none");
        })
}


updatebtn.addEventListener("click", onupdatepost)
postform.addEventListener("submit", onsubmithandler);