

// add task
let display = document.getElementById('result');
function addTask(){let getValue = document.getElementById('userinput').value;
    if(getValue === ''){alert('plz enter data');
        return
    }
    let getFromStorage = localStorage.getItem('task');
    if(getFromStorage === null){getFromStorage = []}
    else{getFromStorage = JSON.parse(getFromStorage)}
    getFromStorage.push(getValue);
    getFromStorage = JSON.stringify(getFromStorage);
    localStorage.setItem('task',getFromStorage);
    document.getElementById('userinput').value = '';
    document.getElementById('userinput').focus();

show()
}
// show data on dom
function show(){let list = localStorage.getItem('task');
    list = JSON.parse(list);
    display.innerHTML = '';
    for(let i = 0;i < list.length;i++){let li = document.createElement('li');
        let liContent = document.createTextNode(list[i]);
        li.appendChild(liContent);
        li.style.listStyle =  'none';
        let btn = document.createElement('button');
        let btnContent = document.createTextNode('Delete');
        btn.setAttribute('onclick',`deleting(${i})`);
        btn.appendChild(btnContent);
        display.appendChild(li);
        display.appendChild(btn);
    }
}
// delete 
function deleting(index){let get = localStorage.getItem('task');
    get = JSON.parse(get);
    get.splice(index,1);
    get = JSON.stringify(get);
    localStorage.setItem('task',get);
    show();
}