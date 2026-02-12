// src/components/IngredientList/IngredientList.jsx

const IngredientList = (props) => {
  return <ul> {props.ingredients.map((ingredient, index) => (
        <li key={index} style={{ backgroundColor: ingredient.color }}>
          {ingredient.name}  <button onClick={() => props.addToBurger(ingredient)}>
    +
  </button> <button onClick={() => props.removeFromBurger(index)}>
  -
</button>
        </li> 
        

      ))}</ul>;
};

export default IngredientList;
