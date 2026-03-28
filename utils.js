function createButtonDel(callback){
    const buttonDelete = document.createElement('button')
    buttonDelete.append('Delete')
    buttonDelete.addEventListener('click', function({target}) {
        target.parentElement.remove()
        if(typeof callback === 'function') {
            callback()
        }
    })
    buttonDelete.style.color = 'red'
    buttonDelete.style.marginLeft = '10px'
    return buttonDelete
}

function createInfoElement(content, tag) {
    const element = document.createElement(tag);
    element.append(content);
    return element;
}