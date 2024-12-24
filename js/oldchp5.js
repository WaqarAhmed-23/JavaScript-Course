console.log('This is chp5:')
// ********Concatinations of strings********
const name=('Waqar');
const greeting=('Good Moring');
console.log(greeting + ' '+ name);

// ********Functions of concatination strings********
// 1st-->Datatype-name.concat();
let html;
html= ('<h1>This is h1 heading </h1> ' + '& <p>This is para</p>');
html=html.concat('This is first string',' ','This is second string');
console.log(html);
console.log(html.length); 
console.log(html.toLowerCase());
console.log(html.toUpperCase());
// Indexing
console.log(html[3]);
console.log(html.indexOf('h1'));//If given string is not defined it show -1.
console.log(html.lastIndexOf('<'));
console.log(html.charAt(3));
console.log(html.endsWith('string'));
console.log(html.endsWith('shbdsjh'));
console.log(html.includes('is'));
console.log(html.substring(0,6));
console.log(html.slice(-3));//It's give you last 3 digits
console.log(html.slice(0,3));
console.log(html.split(' '));
console.log(html.replace('This','it'));//It's replace only first accrences
// ********Tamplate literals********
let a =('success');
let b =('it');
let myHtml=`Hello ${name}
    <h1>This is h1 heading</h1>
    <p>If you want ${a} just do ${b} `;
    document.body.innerHTML = myHtml;