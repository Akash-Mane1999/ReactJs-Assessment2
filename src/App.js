import React, { Component } from "react";
import ProductCard from "./components/productCard";
import CategoryButtons from "./components/CategoryButtons";
import productsData from "./data/productData";
import "./style/style.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      selectedCategory: "All",
      searchTerm: "",
      cart: [],
      darkMode: false,
      showCart: false,
      loading: true
    };
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({ loading: false });
    }, 1000);

    window.addEventListener("scroll", this.handleScroll);
  }

  handleScroll = () => {
    const cards = document.querySelectorAll(".product-card");
    cards.forEach((card) => {
      const top = card.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        card.classList.add("active");
      }
    });
  };

  handleCategory = (category) => {
    this.setState({ selectedCategory: category });
  };

  handleSearch = (e) => {
    this.setState({ searchTerm: e.target.value });
  };

  addToCart = (product) => {
    this.setState({
      cart: [...this.state.cart, product]
    });
  };

  toggleDarkMode = () => {
    this.setState({ darkMode: !this.state.darkMode });
  };

  toggleCart = () => {
    this.setState({ showCart: !this.state.showCart });
  };

  render() {
    const {
      selectedCategory,
      searchTerm,
      cart,
      darkMode,
      showCart,
      loading
    } = this.state;

    let filteredProducts = productsData;

    if (selectedCategory !== "All") {
      filteredProducts = filteredProducts.filter(
        (p) => p.category === selectedCategory
      );
    }

    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className={darkMode ? "dark-mode" : ""}>
        <div className="container mt-4">

          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>E-Commerce Store</h2>

            <div>
              <button
                className="btn btn-outline-secondary me-3"
                onClick={this.toggleDarkMode}
              >
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>

              <button
                className="btn btn-outline-success"
                onClick={this.toggleCart}
              >
                🛒 Cart ({cart.length})
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="text-center mb-3">
            <input
              type="text"
              className="form-control w-50 mx-auto"
              placeholder="Search products..."
              onChange={this.handleSearch}
            />
          </div>

          {/* Categories */}
          <CategoryButtons
            selectedCategory={selectedCategory}
            handleCategory={this.handleCategory}
          />

          {/* Products */}
          {loading ? (
            <div className="text-center mt-5">
              <div className="spinner-border text-primary"></div>
            </div>
          ) : (
            <div className="row mt-4">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <div
                    className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4"
                    key={product.id}
                  >
                    <ProductCard
                      product={product}
                      addToCart={this.addToCart}
                      index={index}
                    />
                  </div>
                ))
              ) : (
                <h4 className="text-center text-danger">
                  No Products Found
                </h4>
              )}
            </div>
          )}
        </div>

        {/* Cart Drawer */}
        <div className={`cart-panel ${showCart ? "open" : ""}`}>
          <div className="d-flex justify-content-between">
            <h5>Your Cart</h5>
            <button className="btn btn-sm btn-danger" onClick={this.toggleCart}>
              X
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="mt-3">Cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                {item.name} - ₹{item.price}
              </div>
            ))
          )}
        </div>
      </div>
    );
  }
}

export default App;