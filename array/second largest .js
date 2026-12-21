let arr = [10,65,80,100,5,1]

let largest = -Infinity;
let SecondLargest = -Infinity

for(let i = 0 ; i<arr.length ; i++)
{
    if(arr[i]> largest)
    {
        SecondLargest = largest;
        largest = arr[i];
    }
    else if 
    (arr[i] > SecondLargest && arr[i]<largest)
{
    SecondLargest = arr[i];
}
}
if(SecondLargest=== -Infinity)
{
     console.log("Second largest does not exist")
}
else 
{
    console.log("Largest =" , largest)
    console.log("second Largest =",SecondLargest);
}