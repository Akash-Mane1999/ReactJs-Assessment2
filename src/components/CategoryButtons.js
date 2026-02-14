import React, { Component } from "react";

class CategoryButtons extends Component {
  render() {
    const { selectedCategory, handleCategory } = this.props;

    const categories = ["All", "Phones", "Shoes", "Watches", "Clothes"];

    return (
      <div className="text-center mb-4">
        {categories.map((category, index) => (
          <button
            key={index}
            className={
              selectedCategory === category
                ? "btn btn-primary m-2"
                : "btn btn-outline-primary m-2"
            }
            onClick={() => handleCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
    );
  }
}

export default CategoryButtons;
