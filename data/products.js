/*
  PRODUCT CATALOG — beginner-friendly editing guide
  --------------------------------------------------
  This file contains the products shown in your shop. Each item is one object
  inside the list below. The store reads this list automatically.

  ADD: Copy one complete { ... } product object, paste it before the closing ];,
       then give it a unique id (for example "new-25").
  DELETE: Remove the complete { ... } object for the item you want to remove.
  PRICE: Change the number after price. Example: price: 125
  PHOTO: Change the image value. Put your photo in the images/ folder and use
         image: "/images/my-photo.jpg". You can also use an https image URL.
  SOLD OUT: Set inStock: false. Set it back to true when available again.

  Save the file and publish your site for everyone to see the changes.
  Category must be Men, Women, Kids, or Accessories. Sizes/colors are lists.
*/
window.PRODUCTS = [
  {id:"w-01",name:"Soft Tailoring Set",price:280,category:"Women",sizes:["S","M","L","XL"],colors:["Blush","Black"],image:"https://picsum.photos/seed/briee-w01/800/1000",description:"An easy, polished matching set for days that call for effortless elegance.",rating:4.9,inStock:true},
  {id:"w-02",name:"Everyday Statement Shirt",price:145,category:"Women",sizes:["S","M","L","XL"],colors:["White","Blue"],image:"https://picsum.photos/seed/briee-w02/800/1000",description:"A crisp, versatile shirt that makes getting dressed feel simple.",rating:4.7,inStock:true},
  {id:"w-03",name:"City Carryall Bag",price:190,category:"Women",sizes:["One size"],colors:["Tan","Black"],image:"https://picsum.photos/seed/briee-w03/800/1000",description:"Room for your essentials in a beautifully easy everyday shape.",rating:4.8,inStock:true},
  {id:"w-04",name:"Golden Hour Dress",price:320,category:"Women",sizes:["S","M","L"],colors:["Gold","Wine"],image:"https://picsum.photos/seed/briee-w04/800/1000",description:"A feel-good occasion dress with a flattering, feminine finish.",rating:4.9,inStock:true},
  {id:"w-05",name:"Weekend Denim Jacket",price:250,category:"Women",sizes:["S","M","L","XL"],colors:["Blue","Black"],image:"https://picsum.photos/seed/briee-w05/800/1000",description:"A timeless layer to throw over your favourite everyday looks.",rating:4.6,inStock:true},
  {id:"w-06",name:"Classic Pleated Skirt",price:175,category:"Women",sizes:["S","M","L"],colors:["Black","Cream"],image:"https://picsum.photos/seed/briee-w06/800/1000",description:"Soft movement and an easy-to-style silhouette for every season.",rating:4.5,inStock:true},
  {id:"w-07",name:"Linen Blend Co-ord",price:295,category:"Women",sizes:["S","M","L","XL"],colors:["Cream","Olive"],image:"https://picsum.photos/seed/briee-w07/800/1000",description:"A breathable coordinated look for warm days and slow weekends.",rating:4.8,inStock:true},
  {id:"w-08",name:"Everyday Ribbed Top",price:95,category:"Women",sizes:["S","M","L"],colors:["Black","White","Pink"],image:"https://picsum.photos/seed/briee-w08/800/1000",description:"A comfortable wardrobe staple with a lovely close fit.",rating:4.4,inStock:true},
  {id:"m-01",name:"Relaxed Oxford Shirt",price:180,category:"Men",sizes:["S","M","L","XL"],colors:["White","Blue"],image:"https://picsum.photos/seed/briee-m01/800/1000",description:"A smart-casual classic, easy to dress up or wear relaxed.",rating:4.7,inStock:true},
  {id:"m-02",name:"Everyday Chino Trousers",price:220,category:"Men",sizes:["30","32","34","36"],colors:["Khaki","Navy"],image:"https://picsum.photos/seed/briee-m02/800/1000",description:"A clean, comfortable fit for workdays, weekends, and everything between.",rating:4.6,inStock:true},
  {id:"m-03",name:"Classic Polo Shirt",price:125,category:"Men",sizes:["S","M","L","XL"],colors:["Black","White","Navy"],image:"https://picsum.photos/seed/briee-m03/800/1000",description:"An easy everyday polo with a neat, timeless look.",rating:4.5,inStock:true},
  {id:"m-04",name:"Lightweight Bomber",price:340,category:"Men",sizes:["M","L","XL"],colors:["Black","Olive"],image:"https://picsum.photos/seed/briee-m04/800/1000",description:"A lightweight layer that brings a polished finish to casual outfits.",rating:4.8,inStock:true},
  {id:"m-05",name:"Weekend Graphic Tee",price:110,category:"Men",sizes:["S","M","L","XL"],colors:["White","Black"],image:"https://picsum.photos/seed/briee-m05/800/1000",description:"A soft everyday tee with an easy, expressive style.",rating:4.3,inStock:true},
  {id:"m-06",name:"Smart Knit Sweater",price:260,category:"Men",sizes:["M","L","XL"],colors:["Charcoal","Cream"],image:"https://picsum.photos/seed/briee-m06/800/1000",description:"A comfortable knit that layers neatly through cooler days.",rating:4.7,inStock:true},
  {id:"kids-01",name:"Little Star Cotton Set",price:150,category:"Kids",sizes:["2-3Y","4-5Y","6-7Y"],colors:["Yellow","Blue"],image:"https://picsum.photos/seed/briee-k01/800/1000",description:"A soft matching set made for busy days and big smiles.",rating:4.8,inStock:true},
  {id:"kids-02",name:"Playday Printed Dress",price:135,category:"Kids",sizes:["2-3Y","4-5Y","6-7Y"],colors:["Pink","Lilac"],image:"https://picsum.photos/seed/briee-k02/800/1000",description:"A playful, comfortable dress for parties, playdates, and sunny days.",rating:4.6,inStock:true},
  {id:"kids-03",name:"Mini Explorer Hoodie",price:170,category:"Kids",sizes:["3-4Y","5-6Y","7-8Y"],colors:["Red","Navy"],image:"https://picsum.photos/seed/briee-k03/800/1000",description:"A cosy hoodie for little adventures and everyday comfort.",rating:4.7,inStock:true},
  {id:"kids-04",name:"Colour Pop T-Shirt",price:75,category:"Kids",sizes:["2-3Y","4-5Y","6-7Y"],colors:["Green","Orange"],image:"https://picsum.photos/seed/briee-k04/800/1000",description:"A bright, soft cotton tee that is ready for anything.",rating:4.4,inStock:true},
  {id:"kids-05",name:"Sunday Best Outfit",price:210,category:"Kids",sizes:["2-3Y","4-5Y","6-7Y"],colors:["Cream","Blue"],image:"https://picsum.photos/seed/briee-k05/800/1000",description:"A sweet occasion-ready look with room to move and play.",rating:4.8,inStock:true},
  {id:"kids-06",name:"Comfy Jogger Set",price:160,category:"Kids",sizes:["3-4Y","5-6Y","7-8Y"],colors:["Grey","Pink"],image:"https://picsum.photos/seed/briee-k06/800/1000",description:"A soft two-piece set made for all-day comfort.",rating:4.5,inStock:true},
  {id:"a-01",name:"Golden Hour Earrings",price:85,category:"Accessories",sizes:["One size"],colors:["Gold"],image:"https://picsum.photos/seed/briee-a01/800/1000",description:"A lovely finishing touch for everyday looks and special moments.",rating:4.9,inStock:true},
  {id:"a-02",name:"Everyday Crossbody",price:210,category:"Accessories",sizes:["One size"],colors:["Tan","Black"],image:"https://picsum.photos/seed/briee-a02/800/1000",description:"Keep your essentials close with this versatile crossbody bag.",rating:4.7,inStock:true},
  {id:"a-03",name:"Soft Touch Scarf",price:90,category:"Accessories",sizes:["One size"],colors:["Blush","Cream","Blue"],image:"https://picsum.photos/seed/briee-a03/800/1000",description:"An easy layer of colour and softness for your outfit.",rating:4.6,inStock:true},
  {id:"a-04",name:"Weekend Bucket Hat",price:100,category:"Accessories",sizes:["S/M","L/XL"],colors:["Cream","Black"],image:"https://picsum.photos/seed/briee-a04/800/1000",description:"A relaxed finishing piece for sunny days out.",rating:4.4,inStock:true}
];
