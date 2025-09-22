const mongoose=require("mongoose");
const Chat=require("./models/chat.js");

main()
.then(()=>{
    console.log("Connection Succesfull");
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let newChats =[
    {
    from:"Kartik",
    to:"Bhumi",
    msg:"hey how are you ",
    created_at: new Date()
    },
    {
    from:"mayank",
    to:"luv",
    msg:"Happy birthday ",
    created_at: new Date()
    },
    {
    from:"Kartik",
    to:"luv",
    msg:"Happy birthday baby ",
    created_at: new Date()
    },
    {
    from:"Karnick",
    to:"Kartik",
    msg:"Mahol pura wavyyyyy",
    created_at: new Date()
    },
    {
    from:"Aayush",
    to:"mayank",
    msg:"behanchod ab hogi Party ",
    created_at: new Date()
    },
    {
    from:"Kartik",
    to:"aaj ka din yadgar bna do",
    msg:"hey how are you ",
    created_at: new Date()
    }
];

Chat.insertMany(newChats);