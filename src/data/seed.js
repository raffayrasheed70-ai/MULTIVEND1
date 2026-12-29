import products from './products.json'
export const seed={
 products,
 users:[['Amna','customer@demo.com','customer'],['Northline','seller@demo.com','seller'],['Admin','admin@demo.com','admin']].map(([name,email,role])=>({name,email,role,password:'demo123',status:'approved'})),
 session:null,cart:[],wish:[],orders:[],commission:12}
