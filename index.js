// initialize the count as 0
// listen for clicks on the increment button
// increment the count variable when the button is clicked
// change the count-el in the html to reflect the new count
// grab the save-el paragraph and store it in a variable called saveEl

let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")

// console.log(countEl)

let count = 0

function increment(){
  count += 1
  countEl.textContent = count
  console.log(count) 
}

// creat a function, save()  which logs out the count when its called


  function save() {
    // creat a variable tht contains both the count and dash separator
    let countStr = count + " - "
// Render the variable in the saveEl using innerText
    saveEl.textContent += countStr
    // set it back to Zero
    countEl.textContent = 0
    count = 0
// NB: make sure to not delete the existing content of the paragraph
    console.log(count)
}

