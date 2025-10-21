var productNameInput = document.getElementById("name")
var productPriceInput = document.getElementById("price")
var productCategoryInput = document.getElementById("category")
var productImgInput = document.getElementById("img")
var productDescInput = document.getElementById("desc")
var updateBtn = document.getElementById("updateBtn")
var addBtn = document.getElementById("addBtn")

var allProduct = []

if (localStorage.getItem("all") != null) {
    allProduct = JSON.parse(localStorage.getItem("all"))
    display()
}

function validName() {
    var regex = /^[A-Z][a-zA-Z\s]{2,29}$/
    if (regex.test(productNameInput.value)) {
        document.getElementById("alertName").classList.replace("d-block", "d-none")
        return true
    }
    document.getElementById("alertName").classList.replace("d-none", "d-block")
    return false
}

function validPrice() {
    var regex = /^(?:\+20|0020|0)?1[0-9]{9}$/
    if (regex.test(productPriceInput.value)) {
        document.getElementById("alertPrice").classList.replace("d-block", "d-none")
        return true
    }
    document.getElementById("alertPrice").classList.replace("d-none", "d-block")
    return false
}

function validCategory() {
    var regex = /^[a-zA-Z\s]{3,}$/
    if (regex.test(productCategoryInput.value)) {
        document.getElementById("alertCategory").classList.replace("d-block", "d-none")
        return true
    }
    document.getElementById("alertCategory").classList.replace("d-none", "d-block")
    return false
}

function validDesc() {
    if (productDescInput.value.trim() !== "") {
        document.getElementById("alertDesc").classList.replace("d-block", "d-none")
        return true
    }
    document.getElementById("alertDesc").classList.replace("d-none", "d-block")
    return false
}

function getValues() {
    if (validName() && validPrice() && validCategory() && validDesc()) {
        var product = {
            name: productNameInput.value,
            price: productPriceInput.value,
            category: productCategoryInput.value,
            img: productImgInput.files[0]?.name,
            desc: productDescInput.value
        }

        allProduct.push(product)
        localStorage.setItem("all", JSON.stringify(allProduct))
        clearData()
        display()
    }
}

function clearData() {
    productNameInput.value = ""
    productPriceInput.value = ""
    productCategoryInput.value = ""
    productImgInput.value = ""
    productDescInput.value = ""
}

function display() {
    var cartoona = ""
    for (var i = 0; i < allProduct.length; i++) {
        cartoona +=
            `<tr>
                <td>${i + 1}</td>
                <td><img src="./Images/${allProduct[i].img}" alt="" width="50"></td>
                <td>${allProduct[i].name}</td>
                <td>${allProduct[i].price}</td>
                <td>${allProduct[i].category}</td>
                <td>${allProduct[i].desc}</td>
                <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
                <td><button onclick="updateProduct(${i})" class="btn btn-warning">Update</button></td>
            </tr>`
    }
    document.getElementById("demo").innerHTML = cartoona
}

function deleteProduct(index) {
    allProduct.splice(index, 1)
    localStorage.setItem("all", JSON.stringify(allProduct))
    display()
}

function searchByName(term) {
    var cartoona = ""
    for (var i = 0; i < allProduct.length; i++) {
        if (allProduct[i].name.toLowerCase().includes(term.toLowerCase().trim())) {
            cartoona +=
                `<tr>
                    <td>${i + 1}</td>
                    <td><img src="./Images/${allProduct[i].img}" alt="" width="50"></td>
                    <td>${allProduct[i].name}</td>
                    <td>${allProduct[i].price}</td>
                    <td>${allProduct[i].category}</td>
                    <td>${allProduct[i].desc}</td>
                    <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
                    <td><button onclick="updateProduct(${i})" class="btn btn-warning">Update</button></td>
                </tr>`
        }
    }
    document.getElementById("demo").innerHTML = cartoona
}

var main;

function updateProduct(index) {
    productNameInput.value = allProduct[index].name
    productPriceInput.value = allProduct[index].price
    productCategoryInput.value = allProduct[index].category
    productDescInput.value = allProduct[index].desc

    addBtn.classList.replace("d-block", "d-none")
    updateBtn.classList.replace("d-none", "d-block")

    main = index
}

function preUpdate() {
    var product = {
        name: productNameInput.value,
        price: productPriceInput.value,
        category: productCategoryInput.value,
        img: allProduct[main].img,  // يحتفظ بالصورة الأصلية
        desc: productDescInput.value
    }

    allProduct.splice(main, 1, product)
    localStorage.setItem("all", JSON.stringify(allProduct))

    display()
    clearData()

    updateBtn.classList.replace("d-block", "d-none")
    addBtn.classList.replace("d-none", "d-block")
}
