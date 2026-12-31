//const url = "http://localhost:4002";
// for deploy we use url
const url=process.env.url

// Show post form
function showPost() {
    document.getElementById("main").style.display = "none"; //hides main id completely
    document.getElementById("post").style.display = "block"; // shows post id completely in block form
}

// Show main page
function showMain() {
    document.getElementById("main").style.display = "block";
    document.getElementById("post").style.display = "none";

    getImages(); // loads all images using GET API /posts
}

// GET API
async function getImages() {

    const response = await fetch(url + "/posts");  //responce stores all posted image url in json
    const data = await response.json();            // data converts json to java object

    const gallery = document.getElementById("gallery"); 

    gallery.innerHTML = "";

    data.posts.forEach(post => {  //posts variable in server.js contains all posts, but here posts is in res.status.json{"posts"} ,it is array of images data so for each(),only responce data can be acessed here, in each array element titles "image" and "caption" are shown here

        gallery.innerHTML += `
            <div class="card">
                <img src="${post.image}">
                <p>${post.caption}</p>
            </div>
        `;

    });
}

// POST API
document.getElementById("postForm").addEventListener("submit", async function(event) { //form is submitted then this executes

    event.preventDefault(); //on default clicking submit will refresh web page to avoid that we use this

    const image = document.getElementById("image").files[0]; //first file uploaded by user, herre files is because file type data in html code
    const caption = document.getElementById("caption").value;

    const formData = new FormData(); // js web API used to send data, new empty formdata is created

    formData.append("image", image);
    formData.append("caption", caption);  // append() addds caption under title "caption" to formdata

    const response = await fetch(url + "/create-post", { 
        method: "POST",
        body: formData
    }); // here fetch has 2 arguements, 1st to which url , 2nd what data and type of http  method

    const data = await response.json();

    alert(data.msg);

    document.getElementById("postForm").reset(); // postform is goes to initial state

    showMain();

});
// all required functions were writen, now home page display
// Initially display main page
getImages();