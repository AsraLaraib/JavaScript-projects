const inputBtn = document.getElementById("input-btn")
const boxEle = document.getElementById("box-el")
let myLeads = []
const inputEle = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")


let storageLeads = JSON.parse(localStorage.getItem("myLeads"))
console.log(storageLeads)

inputBtn.addEventListener("click", ()=>{
    myLeads.push(inputEle.value)
    inputEle.value = ""
    renderLeads()
})

function renderLeads(){
    let listItems = ""
    for(let i=0; i<myLeads.length; i++){
        //listItems += "<li><a target=' _blank' href='" + myLeads[i] +"'>" + myLeads[i] + "</a></li>"
        listItems += `
          <li>
            <a target=' _blank' href='${myLeads[i]}'> 
               ${myLeads[i]}
            </a>
          </li>`
        console.log(listItems)
        

    }           

    ulEl.innerHTML = listItems
  }