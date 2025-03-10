
var productName = document.getElementById("productName") ; 
var productPrice = document.getElementById("productPrice") ; 
var productCateg = document.getElementById("productCateg") ; 
var productDesc = document.getElementById("productDesc") ; 
var productCount = document.getElementById("productCount") ; 
var productContainer ;

if(localStorage.getItem("ourProducts") == null){
    productContainer = []
}
else{
    productContainer =JSON.parse( localStorage.getItem("ourProducts"))
    displayProduct()

}

function addProdcut() {
    let product ={
        pName:productName.value,
        price:productPrice.value,
        categ:productCateg.value,
        desc:productDesc.value ,
        count:productCount.value 
    }
    if(product.count > 1){
        for (let i = 0; i < product.count; i++) {
            productContainer.push(product)
        }
    }
    else{
        productContainer.push(product)
    }
    localStorage.setItem("ourProducts",JSON.stringify(productContainer)) //JSONstringify ==> because convert string to array
    displayProduct()
    clearValue() 
    // console.log(productContainer);
    
}

// Display Product
function displayProduct() {
    let productList = ""
    for (let i = 0; i < productContainer.length; i++) {

        productList += `
        <tr>
            <td>${i+1}</td>
            <td>${productContainer[i].pName}</td>
            <td>${productContainer[i].price}</td>
            <td>${productContainer[i].categ}</td>
            <td>${productContainer[i].desc}</td>
            <td><button class="btn btn-warning" onclick="deleteRow(${i})">Delete</button></td>
            <td><button class="btn btn-danger">Update</button></td>
        </tr>
            
        `
    }
    document.getElementById("tBody").innerHTML = productList 
}


// Clear Value
function clearValue() {
    productName.value = "";
    productPrice.value = "";
    productCateg.value = "";
    productDesc.value = "";
    productCount.value  = "";

}

// Delete All Value
function deleteAll() {
    productContainer.splice(0)
    localStorage.setItem("ourProducts",JSON.stringify(productContainer))
    displayProduct()
}


// Delete Row
function deleteRow(i) {
    productContainer.splice(i , 1)
    localStorage.setItem("ourProducts",JSON.stringify(productContainer))
    displayProduct()
}

// Search Product
function searchProduct(kelma){
    var cartona = ""
    for (var i = 0; i < productContainer.length ; i++) {
        if(productContainer[i].pName.includes(kelma.trim().toLowerCase()) == true){
            cartona += `
            <tr>
                <td>${i+1}</td>
                <td>${productContainer[i].pName}</td>
                <td>${productContainer[i].price}</td>
                <td>${productContainer[i].categ}</td>
                <td>${productContainer[i].desc}</td>
                <td><button class="btn btn-warning" onclick="deleteRow(${i})">Delete</button></td>
                <td><button class="btn btn-danger">Update</button></td>
            </tr>
            `

        } else if (productContainer[i].pName.includes(kelma.trim().toUpperCase()) == true){
            cartona += `
            <tr>
                <td>${i+1}</td>
                <td>${productContainer[i].pName}</td>
                <td>${productContainer[i].price}</td>
                <td>${productContainer[i].categ}</td>
                <td>${productContainer[i].desc}</td>
                <td><button class="btn btn-warning" onclick="deleteRow(${i})">Delete</button></td>
                <td><button class="btn btn-danger">Update</button></td>
            </tr>
            `
        }

    }
    document.getElementById("tBody").innerHTML = cartona 
}


