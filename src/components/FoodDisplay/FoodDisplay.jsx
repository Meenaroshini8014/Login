import React, { useContext } from 'react'
import { StoreContext } from "../../Context/StoreContext";

import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext)

  return (
    <div className="flex flex-wrap justify-center gap-6 mt-8">
      {food_list
        .filter((item) => {
          if (category === "All") return true
          return item.category === category
        })
        .map((item) => (
          <FoodItem
            key={item.id}
            id={item.id}
            name={item.name}
            image={item.image}
            price={item.price}
            description={item.description}
          />
        ))}
    </div>
  )
}

export default FoodDisplay
