let homeCart=document.querySelector(".homeCart")
let body=document.body
let nav=document.querySelector("nav")
let cartSection=document.querySelector(".cartSection")
let cartLink=document.querySelector(".cartLink")
let homeSection=document.querySelector(".home")
let homeLink=document.querySelector(".homeLink")

const shoes = [
  {
    name: "Nike Air Force 1 '07",
    articleNo: "AF1-1001",
    caption: "Classic all white street icon sneaker",
    price: 90,
    image: "https://i.pinimg.com/1200x/b6/9f/13/b69f130c212424c343ebae91e8e1bb88.jpg"
  },
  {
    name: "Nike Air Max 90",
    articleNo: "AM90-1002",
    caption: "Timeless comfort with visible air cushioning",
    price: 130,
    image: "https://i.pinimg.com/1200x/e4/b4/52/e4b452e517db6aa441e89a5e1784fcff.jpg"
  },
  {
    name: "Nike Air Max 270",
    articleNo: "AM270-1003",
    caption: "Max air unit for everyday style",
    price: 150,
    image: "https://i.pinimg.com/1200x/29/f8/aa/29f8aa41de54af524a9abfefcd92e73d.jpg"
  },
  {
    name: "Nike Revolution 6",
    articleNo: "REV6-1004",
    caption: "Lightweight running shoe for daily training",
    price: 60,
    image: "https://i.pinimg.com/1200x/32/30/36/323036ef66b080a077e241ef42684ac1.jpg"
  },
  {
    name: "Nike Pegasus 40",
    articleNo: "PEG40-1005",
    caption: "Responsive ride built for long miles",
    price: 130,
    image: "https://i.pinimg.com/1200x/31/99/7e/31997e4052e7edf36a96ad460078fb9f.jpg"
  },
  {
    name: "Nike Dunk Low",
    articleNo: "DUNKL-1006",
    caption: "Basketball heritage meets street fashion",
    price: 115,
    image: "https://i.pinimg.com/736x/5b/94/e7/5b94e72a31390d272e41c938545f83e1.jpg"
  },
  {
    name: "Nike Blazer Mid '77",
    articleNo: "BLZ77-1007",
    caption: "Vintage hoops style with modern comfort",
    price: 105,
    image: "https://i.pinimg.com/1200x/70/6f/bc/706fbcdcea9d1320b816a4f51524daaa.jpg"
  },
  {
    name: "Nike Air Jordan 1 Low",
    articleNo: "AJ1L-1008",
    caption: "Iconic Jordan silhouette for everyday wear",
    price: 110,
    image: "https://i.pinimg.com/1200x/c9/d3/1d/c9d31dec0d226860c2d43be3708bcdd1.jpg"
  },
  {
    name: "Nike Air Jordan 1 Mid",
    articleNo: "AJ1M-1009",
    caption: "Legendary court style redefined today",
    price: 125,
    image: "https://i.pinimg.com/736x/71/c9/59/71c95984e7d4720467f643f18a7a1507.jpg"
  },
  {
    name: "Nike Metcon 9",
    articleNo: "MET9-1010",
    caption: "Stable training shoe for intense workouts",
    price: 150,
    image: "https://i.pinimg.com/1200x/e1/72/70/e17270984ef17dd9d258bc88ea663188.jpg"
  },
  {
    name: "Nike Downshifter 12",
    articleNo: "DS12-1011",
    caption: "Comfortable daily runner with breathable mesh",
    price: 70,
    image: "https://i.pinimg.com/1200x/8c/54/6a/8c546a1b59ad178ea786487f683ec1bd.jpg"
  },
  {
    name: "Nike Air Zoom Structure 25",
    articleNo: "AZS25-1012",
    caption: "Supportive cushioning for stable strides",
    price: 140,
    image: "https://i.pinimg.com/1200x/a5/eb/b5/a5ebb578a752e52ebaf15559fb5cb5ec.jpg"
  },
  {
    name: "Nike React Infinity Run 4",
    articleNo: "RIR4-1013",
    caption: "Smooth ride reduces injury risk",
    price: 160,
    image: "https://i.pinimg.com/1200x/f6/ff/84/f6ff84687334f5cae9aeecb12cf587a8.jpg"
  },
  {
    name: "Nike Court Vision Low",
    articleNo: "CVL-1014",
    caption: "Retro basketball vibe everyday sneaker",
    price: 75,
    image: "https://i.pinimg.com/1200x/5b/cf/2b/5bcf2bb43b03f79f224f9133f251aeb6.jpg"
  },
  {
    name: "Nike Free Run 5.0",
    articleNo: "FR50-1015",
    caption: "Natural movement flexible running shoe",
    price: 120,
    image: "https://i.pinimg.com/1200x/6b/f8/6c/6bf86c0e453e40ef5ae1c99f9f05c1a6.jpg"
  },
  {
    name: "Nike Air VaporMax 2023",
    articleNo: "VM23-1016",
    caption: "Futuristic air cushioning bold design",
    price: 210,
    image: "https://i.pinimg.com/736x/52/ec/2a/52ec2ad9a2acf18ba674d7c438acd1c0.jpg"
  },
  {
    name: "Nike ZoomX Invincible Run 3",
    articleNo: "ZXIR3-1017",
    caption: "Ultra soft cushioning maximum energy return",
    price: 180,
    image: "https://i.pinimg.com/1200x/4b/ed/45/4bed45039b8f6264b6486e01cf4ebc34.jpg"
  },
  {
    name: "Nike SB Chron 2",
    articleNo: "SBC2-1018",
    caption: "Durable skate shoe with board control",
    price: 85,
    image: "https://i.pinimg.com/1200x/c6/50/20/c65020071c33647689a14949a08eb8a5.jpg"
  },
  {
    name: "Nike Air Huarache",
    articleNo: "AH-1019",
    caption: "Snug fit bold retro styling",
    price: 130,
    image: "https://i.pinimg.com/1200x/89/83/18/89831803e8c62ba54e3140f26d3906ad.jpg"
  },
  {
    name: "Nike Waffle One",
    articleNo: "WO-1020",
    caption: "Modern twist on classic waffle outsole",
    price: 100,
    image: "https://i.pinimg.com/1200x/7d/c5/f0/7dc5f011386857c473e319b413868772.jpg"
  }
];
let sum=""
shoes.forEach(function(item,index){
    sum+=`      <div class="card">
                    <img src=${item.image} alt="">
                  <div class="content">
                      <h3>${item.name}</h3>
                    <h5>${item.articleNo}</h5>
                    <p>${item.caption}</p>
                    <div class="down">
                        <div class="pCard">
                            <h4>$ ${item.price}</h4>
                        </div>
                        <div class="buynow">
                       
                            <button id="${index}">Add Cart <span><i class="ri-arrow-right-up-long-line"></i></span></button>
                        </div>
                    </div>

                  </div>
                
                    <h5 class="blur">BestSeller</h5>
                  

                </div>`

})

homeCart.innerHTML=sum


body.addEventListener("wheel",function(e){
    if(e.deltaY<0){
        nav.style.transform="translateY(100deg)"
    }
    else
    {
          nav.style.transform="translateY(0deg)"
    }
})
let addCart=JSON.parse(localStorage.getItem("cartData"))||[]

homeCart.addEventListener("click",function(elem){
    if(!elem.target.id){
        return
    }
    let cartId=elem.target.id
     
     
    addCart.push(shoes[cartId])
    localStorage.setItem("cartData",JSON.stringify(addCart))

    
})




cartLink.addEventListener("click",function(){
    cartSection.classList.add("active")
    homeSection.style.display="none"
    cartRender();
})
homeLink.addEventListener("click",function(){
    cartSection.classList.remove("active")
    homeSection.style.display="flex"
})

function cartRender(){
  
    let flag=""
addCart.forEach(function(item,index){
    
    flag+=`     <div class="card">
                    <img src=${item.image} alt="">
                  <div class="content">
                      <h3>${item.name}</h3>
                    <h5>${item.articleNo}</h5>
                    <p>${item.caption}</p>
                    <div class="down">
                        <div class="pCard">
                            <h4>$ ${item.price}</h4>
                        </div>
                        <div class="buynow">
                       
                            <button id="${index}">Remove</button>
                        </div>
                    </div>

                  </div>
                
                    <h5 class="blur">BestSeller</h5>
                  

                </div>`
})
cartSection.innerHTML=flag
}

cartSection.addEventListener("click", function (e) {

    let button = e.target.closest("button");  
    if (!button) return;

    let index = Number(button.id);

   
    addCart.splice(index, 1);

    localStorage.setItem("cartData", JSON.stringify(addCart));

 
    cartRender();
});


