let arr = [10,11,12,13,14,15,16]
let oddarr = []
let even = []
for(let i = 0;i<arr.length;i++)
{
    if(arr[i]%2!==0)
    {
        oddarr.push(arr[i])
    }else {
        even.push(arr[i])
    }
}
console.log("printing odd array",oddarr)
console.log("printing even array",even)
console.log("git push by amarrrrrr")