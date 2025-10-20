export const elements ={
    searchForm:document.querySelector('.search'),
    searchInput:document.querySelector('.search__field'),
    searchResList:document.querySelector('.results'),
    InsertSpinner:document.querySelector('.search-results'),
    searchResPages:document.querySelector('.pagination')
    
    
}
export const elementStrings={
    loader:'spinner'
}

export const renderLoader=parent=>{
    const loader =`
    <div class="${elementStrings.loader}">
            <svg><use href="./images/icons.svg#icon-loader">
            </use>
        </svg>
    </div>`;
    parent.insertAdjacentHTML('afterbegin',loader)
}
;

export const clearLoader=()=>{
    const loader=document.querySelector(`.${elementStrings.loader}`);
    if(loader){
        loader.parentElement.removeChild(loader)
    }
}
