import React, { Component } from "react";

class ProductCard extends Component {
  handleAdd = () => {
    const img = document.querySelector(`#img-${this.props.product.id}`);

    if (img) {
      const clone = img.cloneNode(true);
      const rect = img.getBoundingClientRect();

      clone.style.position = "fixed";
      clone.style.top = rect.top + "px";
      clone.style.left = rect.left + "px";
      clone.style.width = "100px";
      clone.style.transition = "all 0.8s ease";
      clone.style.zIndex = 1000;

      document.body.appendChild(clone);

      setTimeout(() => {
        clone.style.top = "20px";
        clone.style.left = "90%";
        clone.style.opacity = 0;
        clone.style.transform = "scale(0.2)";
      }, 10);

      setTimeout(() => {
        document.body.removeChild(clone);
      }, 800);
    }

    this.props.addToCart(this.props.product);
  };

  render() {
    const { product, index } = this.props;
    const { name, price, category, image } = product;

    return (
      <div
        className="card product-card shadow-sm h-100"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="image-container">
          <img
            id={`img-${product.id}`}
            src={image}
            alt={name}
            className="product-image"
          />
        </div>

        <div className="card-body text-center">
          <h5>{name}</h5>
          <span className="badge bg-dark mb-2">{category}</span>
          <h6 className="text-success">₹ {price}</h6>

          <button
            className="btn btn-primary mt-2"
            onClick={this.handleAdd}
          >
            Add to Cart
          </button>
        </div>
      </div>
    );
  }
}

export default ProductCard;
