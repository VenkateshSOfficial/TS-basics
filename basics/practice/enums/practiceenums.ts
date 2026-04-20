enum httpStatusCode{
    ok=200,
    badRequest=400,
    unauthorised=401,
    forbidden=403,
    notfound=404
}

function allStatusCodes(statusCode:httpStatusCode){
    switch(statusCode){
        case httpStatusCode.ok:
            console.log("success");
            break;
        case httpStatusCode.badRequest:
            console.log("its a bad request");
            break;
        case httpStatusCode.unauthorised:
            console.log("needs authentication"); 
            break;
        case httpStatusCode.forbidden:
            console.log("no access to specific scope");
            break;
        case httpStatusCode.notfound:
            console.log("no resource found");  
            break;
        default:
            throw new Error("invalid input");                 
    }
} 

allStatusCodes(httpStatusCode.unauthorised);