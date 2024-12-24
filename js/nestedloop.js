const store_Obj = {
    store_1: {
        Opening_time: "10AM",
        Closing_time: "8PM",
        items:{
            choclate:{
                c1: "Cadburry",
                c2: "DairyMilk",
                c3: "fivstar"
            },
            milk:{
                m1:"amoul",
                m2: "mother"
            }
        }
    },
    store_2: {
        Opening_time: "11AM",
        Closing_time: "8PM"
    },
    store_3: {
        Opening_time: "12AM",
        Closing_time: "8PM"
    },
    store_4: {
        Opening_time: "13AM",
        Closing_time: "8PM"
    }
};
let sArr = [];
sArr.push(store_Obj.store_1);
sArr.push(store_Obj.store_2);
sArr.push(store_Obj.store_3);
sArr.push(store_Obj.store_4);
sArr.forEach(waqar => {
    let time = waqar.Opening_time;
    console.log(time);
});
// console.log(sArr);
sArr.forEach(elemnt =>{
    
});
