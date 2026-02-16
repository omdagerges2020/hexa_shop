const validationpassword = (password)=>{
    if(password.length >= 6){
        return true
    }

    return false
}

module.exports = validationpassword;

