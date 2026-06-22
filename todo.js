const inputValue = document.getElementById("myInput")
const inputDate = document.getElementById("inputDate")
const inputNumber = document.getElementById("inputNumber")
const inputEmail = document.getElementById("inputEmail")
const saveBtn = document.getElementById("saveBtn")
const backBtn = document.getElementById("backbtn")
const themeToggle = document.getElementById("themeToggle")

// let todo = [];

function addMultipleTodo() {
    window.location.href = 'todo.html'
}

backBtn.addEventListener("click", addMultipleTodo);

function changeTheme() {
    document.body.classList.toggle('dark-mode')
}
themeToggle.addEventListener("click", changeTheme);


let showlistItems = JSON.parse(localStorage.getItem("todos")) || [];

let myIndex = localStorage.getItem("selectedIndex")

if (myIndex !== null) {
    inputValue.value = showlistItems[myIndex].userName;
    inputEmail.value = showlistItems[myIndex].usermail;
    inputNumber.value = showlistItems[myIndex].userNumber;
    inputDate.value = showlistItems[myIndex].userDate;
};

function todoList() {
    let userDetail = {
        userName: inputValue.value,
        usermail: inputEmail.value,
        userNumber: inputNumber.value,
        userDate: inputDate.value,
        status: 'pending'
    }
    if (userDetail.userName === "" || userDetail.usermail === "" || userDetail.userNumber === "") {
        alert("please enter a value")
        return;
    }
    if (myIndex === null) {
        showlistItems.push(userDetail);

    } else {
        showlistItems[myIndex] = userDetail;
        localStorage.removeItem('selectedIndex');
    }
    window.location.href = 'todo.html'
    localStorage.setItem("todos", JSON.stringify(showlistItems))
}
saveBtn.addEventListener("click", todoList)
