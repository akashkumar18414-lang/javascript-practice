let arr = [10,20,30,4,9]
let smallest = Infinity;
let secondsmallest = Infinity;
for(let i = 0 ; i< arr.length;i++)
{
    if(arr[i]<smallest)
    {
        secondsmallest = smallest;
        smallest = arr[i];

    }
    else if(arr[i]>smallest&& arr[i]< secondsmallest)
    {
        secondsmallest= arr[i]
    }
}
if(secondsmallest===Infinity)
{
    console.log("DSecond smallest doest not exist")
}
else {
    console.log("smallest=",smallest);
    console.log("second smallest=",secondsmallest);
}