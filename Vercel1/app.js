let form =document.querySelector(".form")

let main=document.querySelector(".main");
// let removeBtn=document.querySelector(".removeBtn");


const deleteTodo=(button)=>{
    button.closest(".parent").remove();
}

const s=90;

s=999;

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    // console.log("Form run",e)

    const todo=e.target.todo.value;
    // console.log("todo=",todo)
    let todelment=document.createElement("p");
    todelment.innerHTML=`<p class="parent">${todo} <button class="removeBtn" onclick="deleteTodo(this)">Remove</button></p>`
    // todelment.textContent=todo;
    main.append(todelment);

})
