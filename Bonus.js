
//Q1:
// let arr=[2,10,3,1]
// let min=arr[0]
// let max=arr[0]
// for(let i=1;i<arr.length;i++){
//     if(min>arr[i])min=arr[i]
//     if(max<arr[i])max=arr[i]

// }
// console.log(min,max)
// let minINdex=arr.indexOf(min)
// let maxINdex=arr.indexOf(max)

// temp=arr[minINdex]
// arr[minINdex]=arr[maxINdex]
// arr[maxINdex]=temp


// console.log(arr)


/************************** */
//Q2:
// const ans=(s)=>{
//     const s2=new Set(s)
//     if(s2.size%2==0)
//     return "girl"
// else
//     return "boy"
// }
// console.log(ans('emaana'))





//Q3:
// function count(arr){
//     let freq = {};
//     for (let i = 0; i < arr.length; i++) {
//        if (freq[arr[i]]) {
//          freq[arr[i]]++;
//   }
  
//   else {
//     freq[arr[i]] = 1;
//   }
// }
// return freq
// }
// console.log(count([1,2,1,3,1]))

/********************************************* */

//Q4:
// function sol(n){
//     let ans=[]
//     for(let i=2;i*i<=n;i++){
//         if(n%i==0){
//             ans.push(i)
//             if(i*i!=n)ans.push(n/i)
//         }

//     }
//     return ans
// }
// console.log(sol(36))


/********************************************* */


//Q5:
// function ans(n,m){
//     let count=0
//     while(true){
//         n*=3
//         m*=2
//         if(n>m)
//             break
//         count++
//     }
//     return count
// }
// console.log(ans(2,10))







