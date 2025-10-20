// export const add=(a,b)=>a+b;
// export const multiple=(a,b)=>a*b;
// export const Id=25;
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
import {elements} from "./base"
export const getInput= ()=>elements.searchInput.value
export const clearInput=()=>{elements.searchInput.value=''}
export const clearResult=()=>{elements.searchResList.innerHTML='';
elements.searchResPages.innerHTML=''}

const limitRecipeTitle=(title,limit=18)=>{
  const newTitle=[];
  if (title.length>limit){
      title.split(' ').reduce((acc,cur)=>{
          if(acc+cur.length<=limit){
              newTitle.push(cur);

          }
          
          return acc+cur.length;/*it works as a argument when reduce function calls on next element of the array*/
          
      },0);
      return `${newTitle.join(' ')}.....`;
      
  }
  
  return title;
}



const renderRecipe=(recipe)=>{
const markup=`<li class="preview">
 <a class="preview__link preview__link--active" href="#${recipe.recipe_id}">
  <figure class="preview__fig">
    <img src="${recipe.image_url}" alt="${recipe.title}" />
  </figure>
  <div class="preview__data">
    <h4 class="preview__title">${limitRecipeTitle(recipe.title)}</h4>
    <p class="preview__publisher">${recipe.publisher}</p>
    <div class="preview__user-generated">
      <svg>
        <use href="./images/icons.svg#icon-user"></use>
      </svg>
    </div>
  </div>
</a>
</li>`;
elements.searchResList.insertAdjacentHTML('beforeend',markup)
}





//type:'prev'or 'next'
const createButton=(page,type,arrow)=>`<button class="btn--inline pagination__btn--${type}" data-goto=${type==='prev'?page-1:page+1}>


<span>Page ${type==='prev'?page-1:page+1}</span>
<svg class="search__icon">
  <use href="./images/icons.svg#icon-arrow-${arrow}"></use>
</svg>

</button>`;

const renderButtons=(page,numResults,resPerPage)=>{
  const pages=Math.ceil(numResults/resPerPage);
  let button;
  if(page===1&&pages>1){
    //Only button to go to next page
    button=createButton(page,'next','right');

  }else if(page<pages){
    //both buttons
    button=`${createButton(page,'prev','left')}
    ${createButton(page,'next','right')}`;
  }else if (page===pages && pages>1){
    //Only button to go to prev page
    button=createButton(page,'prev','left');
  }
  elements.searchResPages.insertAdjacentHTML('afterbegin',button)
};

export const renderResults=(recipes,page=1,resPerPage=10)=>{
  //render results of currente page
  const start=(page-1)*resPerPage;
  const end=page*resPerPage;
  recipes.slice(start,end).forEach((e)=>{renderRecipe(e)});
  //render pagination buttons
  renderButtons(page,recipes.length,resPerPage)
}