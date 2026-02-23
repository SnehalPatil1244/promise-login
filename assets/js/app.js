const cl = console.log;

const PromiseForm = document.getElementById('PromiseForm')
const loginbtn = document.getElementById('loginbtn')
const emailcontrol = document.getElementById('email')
const  passwordcontrol = document.getElementById('password')

 function snackbar(msg,icon){
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
 }

 function onloginsubmit(eve){
    eve.preventDefault()
    let login_obj = {
        email : emailcontrol.value ,
        password : passwordcontrol.value
    }
    PromiseForm.reset()
    login(login_obj.email,login_obj.password)
    .then(res=>{
        cl(res);
        snackbar(`Login Successfully!!!`,'success');

    })
    .catch(err =>{
        cl(err);
         snackbar(`Login failed!!!`,'error')
    })
 }

 function login(email,password){
    let promise = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(email === 'snehal@gmail.com' && password === '123'){
                let data = {
                    userRole :'ADMIN',
                    msg :'Login Successfully!!',
                    token :'JWT Token....'

                }
                resolve(data)
            }else{
                let errormsg = {
                    msg : 'something went wrong!!',
                    code : 404
                }
                reject(errormsg)
            }
        },500)
    })
    return promise
 }

PromiseForm.addEventListener('submit',onloginsubmit)