var registerForm = document.querySelector("#register-form");
var allInput=registerForm.querySelectorAll("INPUT");
var addBtn =document.querySelector("#add-btn");
var model =document.querySelector(".model");
var closeBtn =document.querySelector(".close-icon");
addBtn.onclick=function(){
    model.classList.add("active");
}
closeBtn.addEventListener("click",()=>{
    model.classList.remove("active"); 
    var i;
    for(i=0;i<allInput.length;i++){
        allInput[i].value=''; 
    }
})
var userdata=[];
var profile= document.querySelector("#profile-pic");
var uploadPic= document.querySelector("#upload-field");
var idEL= document.getElementById("id");
var nameEL= document.getElementById("name");
var ageEL= document.getElementById("age");
var studyEL= document.getElementById("study");
var desgEL= document.getElementById("desg");
var numberEL= document.getElementById("number");
var emailEL= document.getElementById("E-mail");
var departmentEL= document.getElementById("department");
var salEL= document.getElementById("sal");
var registerBtn= document.querySelector("#register-btn");
var updateBtn= document.querySelector("#update-btn");
var registerForm = document.querySelector("#register-form");
var imgUrl;


registerBtn.onclick= function(e){
    e.preventDefault();
    registrationData();
    getdataloc();
    registerForm.reset('');
    closeBtn.click();
}
if(localStorage.getItem("userdata")!=null){
    userdata= JSON.parse(localStorage.getItem("userdata"));
}
function registrationData(){
    userdata.push({
        id: idEL.value,
        name: nameEL.value,
        age: ageEL.value,
        study: studyEL.value,
        desg: desgEL.value,
        number: numberEL.value,
        Email: emailEL.value,
        department: departmentEL.value,
        sal: salEL.value,
        profile: imgUrl==undefined ?"img/user image.png":imgUrl
    });
    var userString=JSON.stringify(userdata);
    localStorage.setItem("userdata",userString);
    swal("Registration Successfull!", "New Employee Data Registered.", "success");
}
var tableData= document.querySelector("#table-data");
const getdataloc= () =>{
    tableData.innerHTML="";
    userdata.forEach((data,index) =>{
        tableData.innerHTML += `
        <tr index=${index}>
            <td> ${index+1}</td>
            <td> <img src="${data.profile}" width="40" height="40"> </td>
            <td> ${data.id}</td>
            <td> ${data.name}</td>
            <td> ${data.age}</td>
            <td> ${data.study} </td>
            <td> ${data.desg}</td>
            <td> ${data.number}</td>
            <td> ${data.Email}</td>
            <td> ${data.department}</td>
            <td> ${data.sal}</td>
            <td>
                    <button class="edit-btn" style="background-color: blue;"> <i class="fa fa-edit"></i></button>
                    <button  class="del-btn" style="background-color: red;"> <i class="fa fa-trash"></i></button>
            </td>
        </tr>
        `;
    })

    var i;
    var delBtn=document.querySelectorAll(".del-btn")
    for(i=0;i<delBtn.length;i++){
        delBtn[i].onclick=function(){
            var tr=this.parentElement.parentElement;
            var id=tr.getAttribute("index");
            swal({
                title: "Are you sure?",
                text: "The data will be permanently deleted. Once deleted, you will not be able to recover the employee datails!!",
                icon: "warning",
                buttons: true,
                dangerMode: true,
            })
            .then((willDelete) => {
                if (willDelete) {
                    userdata.splice(id,1);
                    localStorage.setItem("userdata",JSON.stringify(userdata));
                    tr.remove();
                    swal("The User Details has been permanently deleted!!", {
                        icon: "success"
                    });
                } else {
                    swal("The user data is not deleted!",{icon:"error"});
                }
            });
        }
    }

    var allEdit = document.querySelectorAll(".edit-btn");
    for(i=0;i<allEdit.length;i++) {
        allEdit[i].onclick = function(){
            var tr = this.parentElement.parentElement;
            var td= tr.getElementsByTagName("TD");
            var index = tr.getAttribute("index");
            var imgTag = td[1].getElementsByTagName("IMG");
            var profilepic = imgTag[0].src;
            var id=td [2].innerHTML;
            var name = td [3].innerHTML;
            var age=td[4].innerHTML;
            var study = td [5].innerHTML;
            var desg=td[6].innerHTML;
            var number = td [7].innerHTML;
            var Email=td[8].innerHTML;
            var department = td[9].innerHTML;
            var sal=td[10].innerHTML;
            addBtn.click();
            registerBtn.disabled=true;
            updateBtn.disabled=false;
            idEL.value=id;
            nameEL.value=name;
            ageEL.value= age; 
            studyEL.value=study;
            desgEL.value=desg;
            numberEL.value=number;
            emailEL.value=Email;
            departmentEL.value=department;
            salEL.value=sal;
            profile.src= profilepic;
            updateBtn.onclick=function(e){
                userdata[index]={
                    id: idEL.value,
                    name: nameEL.value,
                    age: ageEL.value,
                    study: studyEL.value,
                    desg: desgEL.value,
                    number: numberEL.value,
                    Email: emailEL.value,
                    department: departmentEL.value,
                    sal: salEL.value,
                    profile: uploadPic.value == "" ? profile.src:imgUrl
                }
                localStorage.setItem("userdata",JSON.stringify(userdata));
            }

        }
    }


}
getdataloc();


uploadPic.onchange =function(){
    if(uploadPic.files[0].size<2000000){
        var fReader= new FileReader();
        fReader.onload=function(e){
            imgUrl=e.target.result;
            profile.src=imgUrl;
        }
        fReader.readAsDataURL(uploadPic.files[0]);
    }else{
        alert("File Size is too long.")
    }
}

var searchEL= document.querySelector("#Emp_ID");
searchEL.oninput=function(){
    searchFunc();
}
function searchFunc(){
    var tr= tableData.querySelectorAll("TR");
    var filter=searchEL.value.toLowerCase();
    var i;
    for(i=0;i<tr.length;i++){
        var id=tr[i].getElementsByTagName("TD")[2].innerHTML;
        var name=tr[i].getElementsByTagName("TD")[3].innerHTML;
        var age=tr[i].getElementsByTagName("TD")[4].innerHTML;
        var study=tr[i].getElementsByTagName("TD")[5].innerHTML;
        var desg=tr[i].getElementsByTagName("TD")[6].innerHTML;
        var phno=tr[i].getElementsByTagName("TD")[7].innerHTML;
        var email=tr[i].getElementsByTagName("TD")[8].innerHTML;
        var dept=tr[i].getElementsByTagName("TD")[9].innerHTML;
        var salary=tr[i].getElementsByTagName("TD")[10].innerHTML;
        if(id.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else if(name.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else if(age.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else if(study.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else if(desg.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else if(phno.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else if(email.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else if(dept.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else if(salary.toLowerCase().indexOf(filter)>-1){
            tr[i].style.display="";
        }else{
            tr[i].style.display="none";
        }
    }
}
var delAllBtn=document.querySelector("#del-all-btn");
var allDelBox=document.querySelector("#del-all-box");
delAllBtn.addEventListener('click',()=>{
    if(allDelBox.checked == true){
        swal({
                title: "Are you sure to clear all?",
                text: "All the data will be permanently deleted. Once deleted, you will not be able to recover all the  datails!!",
                icon: "warning",
                buttons: true,
                dangerMode: true,
            })
            .then((willDelete) => {
                if (willDelete) {
                    localStorage.removeItem("userdata");
                    window.location=location.href;
                    swal("All the Details has been permanently deleted!!", {
                        icon: "success"
                    });
                } else {
                    swal("The details are not deleted!",{icon:"error"});
                }
            });
    }else{
        swal("Check the box carefully","Please check the box to delete all the data!!","warning");
    }
})