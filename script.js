const out = (msg) => document.getElementById("output").innerText = msg;

function ej1(){
  let a = +prompt("Número 1");
  let b = +prompt("Número 2");
  out("Suma: " + (a+b));
}

function ej2(){
  let n = +prompt("Número");
  out(n%2===0 ? "Par" : "Impar");
}

function ej3(){
  let a=+prompt("1"), b=+prompt("2"), c=+prompt("3");
  out("Mayor: " + Math.max(a,b,c));
}

function ej4(){
  let a=+prompt("1"), b=+prompt("2"), c=+prompt("3"), d=+prompt("4");
  out("Promedio: " + ((a+b+c+d)/4));
}

function ej5(){
  let b=+prompt("Base"), h=+prompt("Altura");
  out("Área: " + (b*h));
}

function ej6(){
  let b=+prompt("Base"), h=+prompt("Altura");
  out("Área: " + (b*h/2));
}

function ej7(){
  let r=+prompt("Radio");
  out("Área: " + (3.14*r*r));
}

function ej8(){
  let n=+prompt("Número");
  out(n>0?"Positivo": n<0?"Negativo":"Cero");
}

function ej9(){
  let a=+prompt("1"), b=+prompt("2");
  out("Menor: " + (a<b?a:b));
}

function ej10(){
  let e=+prompt("Edad");
  out(e>=18?"Puede votar":"No puede votar");
}

function ej11(){
  let n=+prompt("Número");
  out(n%2===0?"Divisible":"No divisible");
}

function ej12(){
  let d=prompt("Día").toLowerCase();
  out(d==="sabado"||d==="domingo"?"Fin de semana":"Laborable");
}

function ej13(){
  let n=+prompt("Número");
  out(n%3===0 && n%5===0?"Sí":"No");
}

function ej14(){
  let n=+prompt("Número");
  if(n%2===0 && n%3===0) out("Ambos");
  else if(n%2===0) out("Múltiplo de 2");
  else if(n%3===0) out("Múltiplo de 3");
  else out("Ninguno");
}

function ej15(){
  let nac=+prompt("Año nacimiento");
  let edad=new Date().getFullYear()-nac;
  out("Edad: "+edad);
}

function ej16(){
  let a=+prompt("Años");
  let bono = a<=5 ? a*100 : 1000;
  out("Bono: $"+bono);
}