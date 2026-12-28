const name= prompt("Enter Your Name : ");
let luckynum = [ 5,8,25,11,17,27];
let usernum = Math.floor(Math.random()*28);
console.log("Player Name : ", name.toUpperCase() );
console.log("Lucky Number : ",usernum);
if(usernum == luckynum[0]){
    console.log("YOU WON 5000 RUPEES ");
}
else if(usernum== luckynum[1]){
    console.log("YOU WON 4000 RUPEES ");
}
else if(usernum== luckynum[2]){
    console.log("YOU WON 3000 RUPEES ");
}
else if(usernum== luckynum[3]){
    console.log("YOU WON 2000 RUPEES ");
}
else if(usernum== luckynum[4]){
    console.log("YOU WON 1000 RUPEES ");
}
else if(usernum== luckynum[5]){
    console.log("YOU WON 500 RUPEES ");
}
else{
    console.log("YOU WON NOTHING ");
}

