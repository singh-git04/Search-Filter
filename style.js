let users = [
  {
    name: "Aarav Sharma",
    pic: "https://images.unsplash.com/photo-1761839259494-71caddcdd6b3?auto=format&fit=crop&q=60&w=500",
    bio: "Frontend developer from Delhi who loves crafting clean, responsive designs and exploring UI trends."
  },
  {
    name: "Diya Patel",
    pic: "https://images.unsplash.com/photo-1720625752004-a812af10e407?auto=format&fit=crop&q=80&w=987",
    bio: "Creative designer from Ahmedabad passionate about minimal aesthetics and brand storytelling."
  },
  {
    name: "Kabir Mehta",
    pic: "https://plus.unsplash.com/premium_photo-1663013298702-810791b3f4aa?auto=format&fit=crop&q=60&w=500",
    bio: "Backend engineer from Pune who enjoys solving performance issues and building scalable APIs."
  },
  {
    name: "Ananya Iyer",
    pic: "https://images.unsplash.com/photo-1645480057118-20bb6112ab43?auto=format&fit=crop&q=60&w=500",
    bio: "Full-stack developer from Bengaluru, passionate about tech education and open-source contributions."
  },
  {
    name: "Rohan Verma",
    pic: "https://images.unsplash.com/photo-1677129668743-616242c12b01?auto=format&fit=crop&q=60&w=500",
    bio: "AI enthusiast from Mumbai who loves integrating machine learning into everyday apps."
  },
  {
    name: "Ishita Nair",
    pic: "https://plus.unsplash.com/premium_photo-1723874686942-27945cc74ccf?auto=format&fit=crop&q=60&w=500",
    bio: "UX researcher from Kochi fascinated by human-computer interaction and data-driven design."
  },
  {
    name: "Arjun Singh",
    pic: "https://images.unsplash.com/photo-1709207513826-10d0b0e289b4?auto=format&fit=crop&q=60&w=500",
    bio: "Cloud engineer from Chandigarh focused on building secure and efficient serverless architectures."
  }
];

function showUsers(arr) {
  let container = document.querySelector(".card-row");   // ✅ fixed selector

  arr.forEach(function(user) {
    let card = document.createElement("div");
    card.className = "card";

    let img = document.createElement("img");
    img.className = "bg-img";
    img.src = user.pic;

    let blurLayer = document.createElement("div");
    blurLayer.className = "blurred-layer";
    blurLayer.style.backgroundImage = `url(${user.pic})`;

    let content = document.createElement("div");
    content.className = "content";

    let h3 = document.createElement("h3");
    h3.textContent = user.name;

    let p = document.createElement("p");
    p.textContent = user.bio;

    content.append(h3, p);
    card.append(img, blurLayer, content);

    container.appendChild(card);
  });
}

showUsers(users);


let inp = document.querySelector(".search");

inp.addEventListener("input", function () {

  let newUsers = users.filter(user => 
    user.name.toLowerCase().startsWith(inp.value.toLowerCase())
  );

  let container = document.querySelector(".card-row");
  container.innerHTML = "";   // ✅ clear previous cards

  // if no user found
    if(newUsers.length == 0){
    let msg =  document.createElement("div");
    msg.textContent = "No User found";
    msg.style.color = 'white';
    msg.style.fontSize = "20px";
    msg.style.padding = "20px";
    container.appendChild(msg);
    // container.textContent = "no user found"; 
  } 
  else{
       showUsers(newUsers);        // ✅ show filtered cards
  }

});