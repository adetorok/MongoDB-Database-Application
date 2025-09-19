export default ((req, _res, _next)=>{
    console.log(`${req.methot} - 
     ${req.url} from ${req.ip}`);
    
})