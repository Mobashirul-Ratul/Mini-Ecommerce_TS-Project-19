
const buttons = document.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
const price = document.querySelectorAll('.price') as NodeListOf<Element>;
const display_total_cost = document.querySelector('.display_total_cost') as HTMLDivElement;
const total_result = document.querySelector('.total_result') as HTMLDivElement;

let arr:string[] = [];

let calcArr:number[] = [];

let count:number = 0;

let calculation:number = 0;


buttons.forEach((e, i) => {
  e.addEventListener(`click`, () => {
    const itemNum = document.querySelectorAll( '.itemNumber') as NodeListOf<Element>;

    if (arr.includes((price[i] as HTMLSpanElement).innerText)) {
      count = Number((itemNum[i] as HTMLSpanElement).innerText);
      count++;
      (itemNum[i] as HTMLSpanElement).innerText = String(count);
    } else {
      count = 1;
      arr.push((price[i] as HTMLSpanElement).innerText);
      const h4 = document.createElement('h4');
      h4.innerHTML = `$<span class='cost'>${(price[i] as HTMLSpanElement).innerText}</span>* <span class='itemNumber'>${count}</span> <button class='btn'>Remove</button>`;

      display_total_cost.appendChild(h4);
    }

    const btn = document.querySelectorAll('.btn') as NodeListOf<HTMLButtonElement>;


    calculation = Number((price[i] as HTMLSpanElement).innerText);

    calcArr.push(calculation);

    let filtered:number[] = [];
    btn.forEach((e, i) =>
      e.addEventListener(`click`, e => {
      
        
        let num = Number(arr[i]);

        arr = arr.filter(y => y !== arr[i]);

        filtered = calcArr.filter(x => x !== num);

        calcArr = filtered;
        total_result.innerHTML = `<h4>Total Cost :${filtered.reduce((acc, cur) => acc + cur, 0)}</h4>`;
        (e.target as HTMLButtonElement).parentElement!.remove();
      }),
    );

    total_result.innerHTML = `<h4>Total Cost :${calcArr.reduce((acc, cur) => acc + cur, 0)}</h4>`;
  });
});
