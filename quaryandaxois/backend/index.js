import express from 'express';
const app=express();
app.get('/api/products',(req,res)=>{
    const products=[
        {
            id:1,
            name:'Airpods Wireless Bluetooth Headphones',
        },
        {
            id:2,
            name:'iPhone 11 Pro 256GB Memory',
        },
        {
            id:3,
            name:'Cannon EOS 80D DSLR Camera',
        },
        {
            id:4,
            name:'Sony Playstation 4 Pro White Version',
        }

    ]
    if(req.query.search){
      const filterProducts=  products.filter(product=>product.name.includes(req.query.search))
      res.send(filterProducts);
      return; 
    }
    setTimeout(()=>{
        res.send(products);
    },3000)
})
const port=process.env.PORT || 3000;
app.listen(port,()=>{
    console.log( `server running on the port ${port}`);
    
})
