let uesrName = document.getElementById("uesrname")
let Password =document.getElementById("password")
let Email =document.getElementById("email")
let Age = document.getElementById("age")

let allUser = []
let idbredg=""
allUser = JSON.parse(localStorage.getItem("product"))
display() 
function product() {
    let person = {
        name: uesrname.value,
        password: password.value,
        email: email.value,
        age: age.value,
    };
    allUser.push(person)
    localStorage.setItem("product",JSON.stringify(allUser))
    clearInput()
    console.log(allUser)
    display()
    
}
function display() {
    let bag=''
    for (let i = 0; i < allUser.length; i++){
       bag +=`<tr>
      <th scope="row">${i+1}</th>
      <td>${allUser[i].name}</td>
      <td>${allUser[i].password}</td>
      <td>${allUser[i].email}</td>
      <td>${allUser[i].age}</td>
        <td>
        <button onclick='deletproduct(${i})' class="btn btn-danger">delete</button>
        <button onclick='updateproduct(${i})' class="btn btn-warning">update</button>
    </td>
    </tr>`
    }
    document.getElementById("demo").innerHTML = bag
}
function deletproduct(ind) {
    console.log("delete");
    allUser.splice(ind, 1)
    localStorage.setItem("product", JSON.stringify(allUser))
    display()
}
function clearInput() {
     uesrname.value = ""
    password.value = ""
    email.value = ""
    age.value=""
}
function updateproduct(index) { 
    document.getElementById("add").classList="d-none"
    document.getElementById("update").classList = "d-block btn btn-warning"
    uesrname.value = allUser[index].name
    password.value = allUser[index].password
    email.value = allUser[index].email
age.value = allUser[index].age

idbredg=index    
}

function final() {
    let person = {
        name: uesrname.value,
        password: password.value,
        email: email.value,
        age: age.value,
    };
    allUser[idbredg] = person
    localStorage.setItem("product", JSON.stringify(allUser));
    display()
    clearInput()
    document.getElementById("update").classList = "d-none";
    document.getElementById("add").classList = "d-block btn btn-primary";
}   
// 🔎 Search على كل الأعمدة
document.getElementById("search").addEventListener("keyup", function() {
  let value = this.value.toLowerCase();

  let filtered = allUser.filter(user =>
    user.name.toLowerCase().includes(value) ||
    user.email.toLowerCase().includes(value) ||
    user.password.toLowerCase().includes(value) ||
    user.age.toString().includes(value)   
  );

  displaySearch(filtered);
});

function displaySearch(list) {
  let bag = '';
  for (let i = 0; i < list.length; i++) {
    bag += `
      <tr>
        <th scope="row">${i + 1}</th>
        <td>${list[i].name}</td>
        <td>${list[i].password}</td>
        <td>${list[i].email}</td>
        <td>${list[i].age}</td>
        <td>
          <button onclick="deletproduct(${i})" class="btn btn-danger">delete</button>
          <button onclick="updateproduct(${i})" class="btn btn-warning">update</button>
        </td>
      </tr>`;
  }
  document.getElementById("demo").innerHTML = bag;
}