let display=document.getElementById("display")

// console.log(display)

function append(val){
    display.value+=val
    console.log(typeof display.value)
}

function clearall(){
    display.value=""
}

function removelast(){
    display.value=display.value.slice(0,display.value.length-1)
}

function calculate(){
    try{
        display.value=eval(display.value)
    }
    catch{
        display.value="Error"
    }
}