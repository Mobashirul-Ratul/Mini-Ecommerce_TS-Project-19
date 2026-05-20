const buttons = document.querySelectorAll('button');
const price = document.querySelectorAll('.price');
const display_total_cost = document.querySelector('.display_total_cost');
const total_result = document.querySelector('.total_result');


let arr = [];
let countArr = [];
let calcArr = [];

let count = 0;
let index = 0;
let calculation = 0;
let assume = 0;

buttons.forEach((e,i) => {
  e.addEventListener(`click`, () => {
   
  
    const itemNum = document.querySelectorAll('.itemNumber');
    

    
    if (arr.includes(price[i].innerText)) {
      count = itemNum[i].innerText;
       count++;
      itemNum[i].innerText = count;
      
    } else {
      count = 1
       arr.push((price[i].innerText));
           const h4 = document.createElement('h4');
           h4.innerHTML = `$<span class='cost'>${price[i].innerText}</span>* <span class='itemNumber'>${count}</span> <button class='btn'>Remove</button>`;

      display_total_cost.appendChild(h4);
      
    }


    const btn = document.querySelectorAll('.btn');

    const cost = document.querySelectorAll('.cost');
    const itemNumber = document.querySelectorAll('.itemNumber');



    
    calculation = Number(price[i].innerText);
   
    calcArr.push(calculation);
    
    
    let filtered = [];
        btn.forEach((e, i) =>
          e.addEventListener(`click`, e => {
            let num = Number(arr[i]);

            arr = arr.filter(y => y !== arr[i]);
            
             filtered=calcArr.filter(x => x !== num);
           
            calcArr = filtered;
            total_result.innerHTML = `<h4>Total Cost :${filtered.reduce((acc, cur) => acc + cur, 0)}</h4>`;
            e.target.parentElement.remove();
          }),
        );

  
    total_result.innerHTML = `<h4>Total Cost :${calcArr.reduce((acc ,cur)=> acc+cur,0)}</h4>`;

  })
  
})
