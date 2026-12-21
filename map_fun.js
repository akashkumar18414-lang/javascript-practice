let arr=[10,20,30,40]

// let newArr=arr.forEach(
//     (item)=>{
//         console.log(item*2)
// }
// )
// console.log(newArr)


let newArr=arr.filter((item)=>{
   return item==20;
})
console.log(newArr)