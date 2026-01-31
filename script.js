document.addEventListener("DOMContentLoaded", () => {

const display = document.getElementById("display")
const suggestionBox = document.getElementById("aiSuggestion")
const history = []

window.add = (v) => {
display.value += v
}

window.clearDisplay = () => {
display.value = ""
}

window.calculate = () => {
try{
const result = eval(display.value)
history.push(display.value)
display.value = result
generateSuggestion()
}catch{
display.value = "Error"
}
}

/* ===== IA basada en patrones reales ===== */

function generateSuggestion(){

if(history.length < 3) return

const numbers = extractNumbers(history.join(" "))

if(numbers.length < 2) return

const sum = numbers.reduce((a,b)=>a+b,0)
const avg = sum / numbers.length
const last = numbers[numbers.length-1]

const plusCount = count("+")
const multCount = count("*")

let spell

if(plusCount >= 3){
spell = `Hechizo de suma total: ${sum}`
}
else if(multCount >= 2){
spell = `Hechizo de potencia: ${last}² = ${last**2}`
}
else{
spell = `Hechizo de promedio: ${avg.toFixed(2)}`
}

suggestionBox.textContent = spell
}

/* ===== funciones matemáticas claras ===== */

function extractNumbers(text){
return text.match(/\d+(\.\d+)?/g)?.map(Number) || []
}

function count(op){
return history.filter(h=>h.includes(op)).length
}

})
