const ListItem = document.getElementById("listItems")
const addlistBtn = document.getElementById("addBtn")
const mainListDiv = document.getElementById("mainListDiv")
const themeToggle = document.getElementById("themeToggle")
const searchBox = document.getElementById("searchBox")
const paginationDropdown = document.getElementById("paginationDropdown")
const preBtn = document.getElementById("preBtn")
const nextBtn = document.getElementById("nextBtn")
// const filterDropdown = document.getElementById("filterDropdown")

function addMultipleTodo() {
    window.location.href = 'listItems.html'
}
addlistBtn.addEventListener("click", addMultipleTodo);

function changeTheme() {
    document.body.classList.toggle('dark-mode')
}
themeToggle.addEventListener("click", changeTheme);

function searchArray(e) {
    const searchItem = e.target.value.toLowerCase();

    const filteredProducts = showlistItems.filter(item => {
        return item.userName.toLowerCase().includes(searchItem) || item.usermail.toLowerCase().includes(searchItem);
    });
    pageRender(filteredProducts);
}

searchBox.addEventListener("input", searchArray);

function filterArray(e) {
    const filterItem = e.target.value.toLowerCase();
    if (filterItem === "all") {
        pageRender(showlistItems);
    } else if (filterItem === "completed") {
        const filteredProducts = showlistItems.filter(item => {
            return item.status === "completed";
        });
        pageRender(filteredProducts);
    } else {
         const pendingProducts = showlistItems.filter(item => {
            return item.status === "pending";
        });
        pageRender(pendingProducts);
    };
}

filterDropdown.addEventListener("input", filterArray);


let showlistItems = JSON.parse(localStorage.getItem("todos"));
// console.log("🚀 ~ showlistItems:", showlistItems)

function pageRender(filteredProducts) {
    ListItem.innerHTML = " ";
    filteredProducts.forEach((item, index) => {

        const textdetail = document.createElement("li");
        const innerText = document.createElement("p")
        innerText.textContent = item.userName;
        textdetail.appendChild(innerText);

        const innerMail = document.createElement("p")
        innerMail.textContent = item.usermail;
        textdetail.appendChild(innerMail);

        const innerNumber = document.createElement("p")
        innerNumber.textContent = item.userNumber;
        textdetail.appendChild(innerNumber);

        const innerDate = document.createElement("p")
        innerDate.textContent = item.userDate;
        textdetail.appendChild(innerDate);

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.className = "edit-btn"
        textdetail.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.className = "delete-btn secondary"
        textdetail.appendChild(deleteBtn);


        deleteBtn.addEventListener("click", () => deletList(index));
        editBtn.addEventListener("click", () => editList(index))

        ListItem.appendChild(textdetail);


        if (item.status === "completed") {
            textdetail.classList.add("show-check-mark")
        }
        function checkMark() {
            textdetail.classList.toggle('show-check-mark');

            if (showlistItems[index].status === "pending") {
                showlistItems[index].status = "completed"
            }
            else {
                showlistItems[index].status = "pending"
            };

            const checkmark = showlistItems[index].status
            const checkmarkItem = showlistItems[index]
            console.log("checkmarkItem:", checkmarkItem)
            console.log("checkmark:", checkmark)
            localStorage.setItem("todos", JSON.stringify(showlistItems));
        }
        textdetail.addEventListener("click", checkMark);

    });
}
function deletList(index) {
    showlistItems.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(showlistItems));
    pageRender(getPagination());
}
function editList(index) {
    localStorage.setItem("selectedIndex", index);
    window.location.href = 'listItems.html'

}

let itemsPerPage = 5;
let currentPage = 0;

function paginationValue(e) {
    itemsPerPage = Number(e.target.value);
    currentPage = 0;
    pageRender(getPagination());
}
paginationDropdown.addEventListener("change", paginationValue)

function getPagination() {
    const sliced = showlistItems.slice(currentPage * itemsPerPage, currentPage * itemsPerPage + itemsPerPage);
    return sliced
}

function prevPage() {
    console.log('dsfs')
    if (currentPage !== 0) {
        currentPage -= 1;
    }
    pageRender(getPagination());
};

function nextPage() {
    totalPages = Math.ceil(showlistItems.length / itemsPerPage);
    if (currentPage < totalPages - 1) {
        currentPage += 1;
    }
    pageRender(getPagination());
};

preBtn.addEventListener("click", prevPage);
nextBtn.addEventListener("click", nextPage);


pageRender(getPagination());