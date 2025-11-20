const cl = console.log;

const postContainer = document.getElementById("postContainer");
const formId = document.getElementById("formId");
const TitleControl = document.getElementById("Title");
const ContentControl = document.getElementById("Content");
const userIdControl = document.getElementById("UserId");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");
const loder = document.getElementById("loder");


function snackbar(title, icon) {
    Swal.fire({
        title,
        icon,
        timer: 2000
    })
}

function loader(flag){
    if(flag){
        loder.classList.remove("d-none")
    }else{
        loder.classList.add("d-none");
    }
}


let BASE_URL = 'https://jsonplaceholder.typicode.com';

let POST_URL  = `${BASE_URL}/posts`;


function fetchAllData(){
     loader(true)
    let xhr = new XMLHttpRequest();

    xhr.open("GET", POST_URL);

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status < 300){
            let data = JSON.parse(xhr.response)
            creatCard(data);

        }else{
            snackbar("Something went wrong !!!");
        }
        loader(false)
    }

    xhr.send(null);
}
fetchAllData();

const creatCard = (arr) =>{
    let result = arr.map(post =>{
        return `
               <div class="card mb-3 bg-white rounded" id="${post.id}">
                    <div class="card-header">
                        <h3 class="m-0">${post.title}</h3>
                    </div>
                    <div class="card-body">
                        <p>
                            ${post.body}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-primary"onclick = "onEdit(this)">Edit</button>
                        <button class="btn btn-sm btn-outline-danger" onclick = "onremove(this)">Remove</button>
                    </div>
                </div> 
        `
    }).join("");
    postContainer.innerHTML = result;
}


function onsubmitEvent(eve){

    eve.preventDefault();
    loader(true)

    let cardObj = {
        title : TitleControl.value,
        body:ContentControl.value,
        userId: userIdControl.value
    }

    eve.target.reset();
        
    let xhr = new XMLHttpRequest();

    xhr.open("POST", POST_URL);

    xhr.onload = function(){
        if(xhr.status === 201){
            let res = JSON.parse(xhr.response);

            let card = document.createElement("div");
            card.id = res.id;
            card.className = "card mb-3 bg-white rounded"
            card.innerHTML = `
                            <div class="card-header">
                        <h3 class="m-0">${cardObj.title}</h3>
                    </div>
                    <div class="card-body">
                        <p>
                            ${cardObj.body}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-primary" onclick = "onEdit(this)">Edit</button>
                        <button class="btn btn-sm btn-outline-danger" onclick = "onremove(this)">Remove</button>
                    </div>
            `;
            postContainer.append(card);
            snackbar("New post is Created Successfully!!!","success");
        }
        loader(false)
    }

    xhr.send(JSON.stringify(cardObj));

}

function onremove(ele){

        Swal.fire({
  title: "Do you want to remove the post?",
  showCancelButton: true,
  confirmButtonText: "Remove",
  denyButtonText: `Remove`,
  confirmButtonColor: "#e03131"
}).then((result) => {
  if (result.isConfirmed) {
   
    loader(true)
    let REMOVE_ID = ele.closest(".card").id;

    let REMOVE_URL = `${POST_URL}/${REMOVE_ID}`;
             
      
    let xhr = new XMLHttpRequest();
     
    xhr.open("DELETE", REMOVE_URL);

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status < 300){
            let res = xhr.response;
            ele.closest(".card").remove();

        }else{
            snackbar("Something went wrong !!!");
        }
        loader(false)
    }

    xhr.send(null);

  }
  snackbar("Done", "success");
});


}


function onEdit(ele){
      loader(true)
    let EDIT_ID = ele.closest(".card").id;

    localStorage.setItem("EDIT_ID", EDIT_ID);

    let EDIT_URL = `${POST_URL}/${EDIT_ID}`;


    let xhr = new XMLHttpRequest();

    xhr.open("GET",EDIT_URL );

   xhr.onload = function(){
    if(xhr.status >= 200 && xhr.status < 300){
        let res = JSON.parse(xhr.response);
        
        TitleControl.value = res.title;
        ContentControl.value = res.body;
        userIdControl.value = res.userId;

        submitBtn.classList.add("d-none");
        updateBtn.classList.remove("d-none");

    }else{
        snackbar("Something went wrong !!!", "error")
    }
    loader(false)
   }

    xhr.send(null);
}

function onupdateEvent(){

       loader(true)
    let UPDATE_ID = localStorage.getItem("EDIT_ID");

    let UPDATE_URL = `${POST_URL}/${UPDATE_ID}`;

    let updateObj = {
        title : TitleControl.value,
        body : ContentControl.value,
        userId: userIdControl.value
    }

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", UPDATE_URL);

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status < 300){
            
            let card = document.getElementById(UPDATE_ID);

            card.innerHTML = `
                             
                    <div class="card-header">
                        <h3 class="m-0">${updateObj.title}</h3>
                    </div>
                    <div class="card-body">
                        <p>
                            ${updateObj.body}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-primary"onclick = "onEdit(this)">Edit</button>
                        <button class="btn btn-sm btn-outline-danger" onclick = "onremove(this)">Remove</button>
                    </div>
                
            `;
            snackbar(" post Updated Successfully!!!","success");
        }
        loader(false)
    }



    xhr.send(JSON.stringify(updateObj));
    formId.reset();
    submitBtn.classList.remove("d-none");
        updateBtn.classList.add("d-none");
}




updateBtn.addEventListener("click", onupdateEvent);
formId.addEventListener("submit", onsubmitEvent);



