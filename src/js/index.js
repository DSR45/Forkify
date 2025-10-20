// console.log('Hello World!')

// import str from "./models/Search";
// const x=53;
// console.log(`Importing ${str} .And value of x ${x}`)

// import {add,multiple,Id} from "./views/searchView";/*for using them with same name */
// import {add as a ,multiple as m,Id as I} from "./views/searchView";/*for using them with different name */
// import * as everything from "./views/searchView"/*Importing all from module */



// console.log(`Using  add function ${add(Id,5)} and multiple function ${multiple(Id,9)}`)/* 1st way */
// console.log(`Using  add function ${a(I,5)} and multiple function ${m(I,9)}`) /* 2nd way */
// console.log(`Using  add function ${everything.add(everything.Id,5)} and multiple function ${everything.multiple(everything.Id,9)}`) /* 3rd way */
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

import Search from "./models/Search";
import * as SearchViews from "./views/searchView"
import {elements,renderLoader,clearLoader} from "./views/base";
import Recipe from "./models/Recipe"

/*Global state of the app 
*- Search object
*-Current recipe object 
*-Shopping list object 
*-Liked recipes
*/

const state={}
const controlSearch=async ()=>{
    //1) Get query from the view
    const query=SearchViews.getInput()
    if(query){
        //2) New search object and add to state 
        state.search =new Search(query);
        //3) Prepare UI for results
        SearchViews.clearResult()
        SearchViews.clearInput()
        renderLoader(elements.InsertSpinner)
        try{ //4) Seach for recipes
        await state.search.getResults();
        //5) Render results on UI
        clearLoader()
        SearchViews.renderResults(state.search.result)}
        catch(err){
            alert(err)
            clearLoader()
        }
       
        
       
        
        
    }
}

elements.searchForm.addEventListener('submit', e=>{
    e.preventDefault();
    controlSearch();
    
    
})

elements.searchResPages.addEventListener('click',e=>{
    const btn=e.target.closest('.btn--inline');
    
    if(btn){
        const goToPage =parseInt(btn.dataset.goto,10);
        SearchViews.clearResult()
        SearchViews.renderResults(state.search.result,goToPage)
        
    }
})

/*======*/
/*Recipe Controller */
/*======*/

const controllRecipe=async ()=>{
    //Get Id from URL
    const id=window.location.hash.replace('#','')

    if (id){
         //Prepare UI for changes

    //Create New recipe Object
    state.recipe=new Recipe(id)
    try{
        //Get recipe data
    await state.recipe.getRecipe()

    //Calculate serving and time
    state.recipe.calcTime()
    state.recipe.calcTime()
    state.recipe.parseIngredient()
   

    //Render Recipe
    console.log(state.recipe)
    }
    catch(err){
        alert(err)
    }
    
    }
   
   

}

// window.addEventListener('hashchange',controllRecipe)
// window.addEventListener('load',controllRecipe)

['hashchange','load'].forEach(event=>{window.addEventListener(event,controllRecipe)})
















