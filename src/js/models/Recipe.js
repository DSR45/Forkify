import axios from 'axios'

export default class Recipe{constructor(id){
    this.id=id
}

async getRecipe(){
    try{
        const res=await axios(`https://forkify-api.herokuapp.com/api/get?rId=${this.id}`);
        this.img=res.data.recipe.image_url;
        this.title=res.data.recipe.title;
        this.author=res.data.recipe.publisher;
        this.source=res.data.recipe.source_url;
        this.ingredient=res.data.recipe.ingredients;
        

        
    }
    catch(error){
        console.log(error)
        alert(
            'Something Went Wrong :('
        )

    }
}

calcTime(){
    const numIng=this.ingredient.length;
    const periods=Math.ceil(numIng/3);
    this.time=periods*15;

}

calcServings(){
    this.serving=4;
}
parseIngredient(){
    const unitLong=['tablespoons','tablespoon','ounces','ounce','cups','pounds','teaspoons','teaspoon']

    const unitShort=['tbsp','tbsp','oz','oz','cup','pound','tsp','tsp']
    const newIngredient=this.ingredient.map(el=>{
        //Uniform Units
        let ingredient=el.toLowerCase()
       unitLong.forEach((unit,i)=>{ingredient=ingredient.replace(unit,unitShort[i])});
       
       //Remove Paranthesis
        ingredient=ingredient.replace(/\s*\(.*?\)\s*/g, '')
       //Parse Ingredient into count, unit and ingredient 
       return ingredient
        
    })
    this.ingredient=newIngredient
   
}

}



