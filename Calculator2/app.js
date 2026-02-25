
let g = ''

let First_number;

let op=''

let result;

let x=document.getElementById('input_box')


document.getElementById('button1').onclick = function() {
  
  x.value = x.value+'1'
  g=g+'1'
}

document.getElementById('button2').onclick = function() {
  
  x.value = x.value+'2'
  g=g+'2'
}

document.getElementById('button3').onclick = function() {

  x.value = x.value+'3'
  g=g+'3'
}

document.getElementById('button4').onclick = function() {
  
  x.value = x.value+'4'
  g=g+'4'
}

document.getElementById('button5').onclick = function() {
  
  x.value = x.value+'5'
  g=g+'5'
}

document.getElementById('button6').onclick = function() {

  x.value = x.value+'6'
  g=g+'6'
}

document.getElementById('button7').onclick = function() {
 
  x.value = x.value+'7'
  g=g+'7'
}

document.getElementById('button8').onclick = function() {

  x.value = x.value+'8'
  g=g+'8'
}

document.getElementById('button9').onclick = function() {
 
  x.value = x.value+'9'
  g=g+'9'
}

document.getElementById('button0').onclick = function() {

  x.value = x.value+'0'
  g=g+'0'
}


document.getElementById('add_button').onclick = function () {
  x.value=x.value+ '+'
  First_number=Number(g)
  g=''
  op='+'
}

document.getElementById('sub_button').onclick = function () {
  x.value=x.value+ '-'
  First_number=Number(g)
  g=''
  op='-'
}

document.getElementById('mul_button').onclick = function () {
  x.value=x.value+ '*'
  First_number=Number(g)
  g=''
  op='*'
}

document.getElementById('div_button').onclick = function () {
  x.value=x.value+ '/'
  First_number=Number(g)
  g=''
  op='/'
}

document.getElementById('result_button').onclick = function() {

  if(op=='+'){
    result=First_number+Number(g)
    x.value=result
  }

  else if(op=='-'){
      result=First_number-Number(g)
      x.value=result
  }
  
  else if(op=='*'){
    result=First_number*Number(g)
    x.value=result
  }

  else
  {
    result=First_number/Number(g)
    x.value=result
  }

}

document.getElementById('clear_button').onclick = function () {
  x.value=''
  g=''
  result=0
  First_number=0
  op=''
}
