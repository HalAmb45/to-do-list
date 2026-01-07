var taskInput = document.querySelector('#task-input')
var btnAction = document.querySelector('#btn-action')
var taskList = document.querySelector('#task-list')

let tasks=[]

 let emptyLi = document.createElement('li')
 let emptyP= document.createElement('p')
 emptyP.innerHTML = "No task avaible."
 emptyP.style.fontSize = "17px"
 emptyP.style.fontWeight = "500"
 emptyP.style.fontStyle = 'italic'
 emptyP.style.color= 'silver'

 emptyLi.append(emptyP)

 taskList.append(emptyLi)

 function deleteTask(idx){
   tasks = tasks.filter((t,index)=> index != idx)
    transformArray()
 }

 function transformArray(){
     taskList.innerHTML = ""
     tasks.map((task,idx)=>{
         let liEle = document.createElement('li')
         
    let fieldDiv = document.createElement('div')
    fieldDiv.classList.add('field')

    let checkIcon = document.createElement('i')
    checkIcon.classList.add('ri-checkbox-blank-circle-line')
    checkIcon.style.fontSize = "20px"

    checkIcon.addEventListener('click',()=>{
       checkIcon.setAttribute('class','ri-checkbox-circle-line')
    })

    let taskPara = document.createElement('p')
    taskPara.innerHTML = task
    taskPara.style.fontSize ="17px"

    fieldDiv.append(checkIcon)
    fieldDiv.append(taskPara)
    
    liEle.append(fieldDiv)

    let closeIcon = document.createElement('i')
    closeIcon.classList.add('ri-close-line')

    closeIcon.addEventListener('click',()=>{
       deleteTask(idx) 
    })

    liEle.append(closeIcon)

    taskList.append(liEle)
    })
    
 }

btnAction.addEventListener('click',()=>{
    if(taskInput.value === ''){
        alter('Enter your task !!')
        return 
    }
    tasks.push(taskInput.value)
    transformArray()
    taskInput.value=""
    })