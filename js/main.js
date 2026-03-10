var productsContainer;

if(localStorage.getItem('ourProducts') !=null){
    productsContainer = JSON.parse(localStorage.getItem('ourProducts'))
    dispalyProducts();
}
else
{
    productsContainer = [];
}    


var productNameInput = document.getElementById('productName');
var productPriceInput = document.getElementById('productPrice');
var productCategoryInput = document.getElementById('productCategory');
var productDescInput = document.getElementById('productDesc');

var currentIndex = null;
var updateMode = false;


function addProduct(){

    let valid = true;
 

    document.getElementById('nameError').innerHTML = "";
    document.getElementById('priceError').innerHTML = "";
    document.getElementById('categoryError').innerHTML = "";
    document.getElementById('descError').innerHTML = "";

    
    if (!validateProductName()) {
        document.getElementById('nameError').innerHTML = "Product name must contain letters only (3-8 letters)";
        valid = false;
    }

    
    if (!validateProductPrice()) {
        document.getElementById('priceError').innerHTML = "Price must be between 5000 and 200000";
        valid = false;
    }

    
    if (!validateProductCategory()) {
        document.getElementById('categoryError').innerHTML = "Category must be Laptop, Mobile, Tablet, Tv, Telvision or iPad";
        valid = false;
    }

    
    if (!validateProductDesc()) {
        document.getElementById('descError').innerHTML = "Description must contain words separated by spaces";
        valid = false;
    }

    if (!valid) return; 



    var product = {
        name:productNameInput.value,
        price:productPriceInput.value,
        Category:productCategoryInput.value,
        Desc:productDescInput.value,
    }

    if(updateMode == true){
        productsContainer[currentIndex] = product;
        updateMode = false;
    }
    else{
        productsContainer.push(product);
    }

    localStorage.setItem('ourProducts', JSON.stringify(productsContainer));
    clearForm();
    dispalyProducts();

    document.getElementById('mainBtn').innerHTML = "Add Product";
}


function clearForm(){
productNameInput.value = "";
productPriceInput.value = "";
productCategoryInput.value = "";
productDescInput.value = "";
}


function dispalyProducts(){
    var cartoona= '';
    for(var i = 0; i< productsContainer.length; i++){
        cartoona += `<tr>
            <td>${i}</td>
            <td>${productsContainer[i].name}</td>
            <td>${productsContainer[i].price}</td>
            <td>${productsContainer[i].Category}</td>
            <td>${productsContainer[i].Desc}</td>
            <td><button onclick='updateProduct(${i})' class=" btn btn-outline-info">Update</button></td>
            <td><button onclick='deleteProduct(${i})' class=" btn btn-outline-danger">Delete</button></td>
            </tr>`
    }

    document.getElementById('tableBody').innerHTML=cartoona;
}


function deleteProduct(index){
    var confirmDelete = confirm("Are you sure you want to delete this product?");
    
    if(confirmDelete){ 
        productsContainer.splice(index,1);
        localStorage.setItem('ourProducts', JSON.stringify(productsContainer));
        dispalyProducts();
    }
}


function searchProduct(term){
    var cartoona= '';
    for(var i=0; i<productsContainer.length; i++){

        if(productsContainer[i].name.toLowerCase().includes(term.toLowerCase()) == true)
        {

             cartoona += `<tr>
            <td>${i}</td>
            <td>${productsContainer[i].name}</td>
            <td>${productsContainer[i].price}</td>
            <td>${productsContainer[i].Category}</td>
            <td>${productsContainer[i].Desc}</td>
            <td><button onclick='updateProduct(${i})' class=" btn btn-outline-info">Update</button></td>
            <td><button onclick='deleteProduct(${i})' class=" btn btn-outline-danger">Delete</button></td>
            </tr>`
        }
        
    }
        document.getElementById('tableBody').innerHTML = cartoona;
}


function updateProduct(index){
    
    var confirmUpdate = confirm("Are you sure you want to edit this product?");
    
    if(confirmUpdate){ 
        currentIndex = index;
        updateMode = true;

        productNameInput.value = productsContainer[index].name;
        productPriceInput.value = productsContainer[index].price;
        productCategoryInput.value = productsContainer[index].Category;
        productDescInput.value = productsContainer[index].Desc;

        document.getElementById('mainBtn').innerHTML = "Update";
    }
    
}


function validateProductName(){

    var regex = /^[a-zA-Z]{3,8}$/;

    if(regex.test(productNameInput.value)== true)
    {
        return true;
    }
    else
    {
        return false;
    }
}


function validateProductPrice(){
    var regex = /^(5000|[5-9][0-9]{3}|[1-9][0-9]{4}|1[0-9]{5}|200000)$/

    if(regex.test(productPriceInput.value)== true)
    {
        return true;
    }
    else
    {
        return false;
    }
}


function validateProductCategory(){
    var regex = /^(Laptop|Mobile|Tablet|iPad|Phone|TV|Television)$/i;

    if(regex.test(productCategoryInput.value)== true)
    {
        return true;
    }
    else
    {
        return false;
    }
}

function validateProductDesc(){
    var regex = /^[A-Za-z]+(\s[A-Za-z]+)*$/;

    if(regex.test(productDescInput.value)== true)
    {
        return true;
    }
    else
    {
        return false;
    }
}
