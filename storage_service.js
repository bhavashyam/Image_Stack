//this code depends on cloud storage provider 
//we can choose AWS or cloudinary or imagekit based on pricing and better service providing there is swift between them
//i am using image kit here
const ImageKit=require('@imagekit/nodejs')
const imagekit=new ImageKit({
    privateKey: process.env.privatekey //through this private kay we can tell to which account file should save
})

async function uploadFile(buffer){ // actual image is stored in this buffer variable from server.js
    const result=await imagekit.files.upload({
        file: buffer.toString("base64"), // actual image is binary that converted to base of 64
        fileName: "imagekit.jpg"
    })
    return result
}
module.exports=uploadFile