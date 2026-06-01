let apiLink = "https://fakestoreapi.com/products";

fetch(apiLink)
  .then((res) => res.json())
  .then((products) => {

    // Task 1
    console.log("TASK 1 - ALL PRODUCTS");
    products.forEach(p => {
      console.log("Title:", p.title);
      console.log("Price:", p.price);
    });

    // Task 2
    console.log("TASK 2 - PRODUCT TITLES");
    products.forEach(p => console.log(p.title));

    // Task 3
    console.log("TASK 3 - TOTAL PRODUCTS");
    console.log("Total Products:", products.length);

    // Task 4
    console.log("TASK 4 - CATEGORIES");
    let categories = [...new Set(products.map(p => p.category))];
    categories.forEach(c => console.log(c));

    // Task 5
    console.log("TASK 5 - PRODUCTS ABOVE $50");
    products
      .filter(p => p.price > 50)
      .forEach(p => console.log(`${p.title} - ${p.price}`));

    // Task 6
    console.log("TASK 6 - PRODUCTS BELOW $50");
    products
      .filter(p => p.price < 50)
      .forEach(p => console.log(`${p.title} - ${p.price}`));

    // Task 7
    console.log("TASK 7 - FIRST PRODUCT ABOVE $100");
    console.log(products.find(p => p.price > 100));

    // Task 8
    console.log("TASK 8 - SEARCH PRODUCT");
    let searchText = "shirt";
    let searchResult = products.filter(p =>
      p.title.toLowerCase().includes(searchText.toLowerCase())
    );
    console.log(searchResult);

    // Task 9
    console.log("TASK 9 - ELECTRONICS COUNT");
    let electronicsCount = products.filter(
      p => p.category === "electronics"
    ).length;
    console.log("Electronics Count:", electronicsCount);

    // Task 10
    console.log("TASK 10 - HIGHEST PRICE PRODUCT");
    let highestPrice = products.reduce((a, b) =>
      a.price > b.price ? a : b
    );
    console.log(highestPrice);

    // Task 11
    console.log("TASK 11 - LOWEST PRICE PRODUCT");
    let lowestPrice = products.reduce((a, b) =>
      a.price < b.price ? a : b
    );
    console.log(lowestPrice);

    // Task 12
    console.log("TASK 12 - TOTAL PRICE");
    let totalPrice = products.reduce((sum, p) => sum + p.price, 0);
    console.log(totalPrice.toFixed(2));

    // Task 13
    console.log("TASK 13 - AVERAGE PRICE");
    console.log((totalPrice / products.length).toFixed(2));

    // Task 14
    console.log("TASK 14 - HIGHEST RATING");
    let highestRated = products.reduce((a, b) =>
      a.rating.rate > b.rating.rate ? a : b
    );
    console.log(highestRated.title, highestRated.rating.rate);

    // Task 15
    console.log("TASK 15 - LOWEST RATING");
    let lowestRated = products.reduce((a, b) =>
      a.rating.rate < b.rating.rate ? a : b
    );
    console.log(lowestRated.title, lowestRated.rating.rate);

    // Task 16
    console.log("TASK 16 - CATEGORY COUNT");
    let categoryCount = products.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    console.log(categoryCount);

    // Task 17
    console.log("TASK 17 - DISCOUNT PRODUCTS");
    let discountProducts = products.map(p => ({
      title: p.title,
      oldPrice: p.price,
      newPrice: +(p.price * 0.9).toFixed(2)
    }));
    console.log(discountProducts);

    // Task 18
    console.log("TASK 18 - LOW TO HIGH");
    console.log([...products].sort((a, b) => a.price - b.price));

    // Task 19
    console.log("TASK 19 - HIGH TO LOW");
    console.log([...products].sort((a, b) => b.price - a.price));

    // Task 20
    console.log("TASK 20 - ANY PRODUCT ABOVE $500");
    console.log(products.some(p => p.price > 500));

    // Task 21
    console.log("TASK 21 - ALL PRODUCTS RATING > 3");
    console.log(products.every(p => p.rating.rate > 3));

    // Task 22
    console.log("TASK 22 - TOP 5 COSTLIEST");
    [...products]
      .sort((a, b) => b.price - a.price)
      .slice(0, 5)
      .forEach(p => console.log(p.title));

    // Task 23
    console.log("TASK 23 - TOP 5 RATED");
    [...products]
      .sort((a, b) => b.rating.rate - a.rating.rate)
      .slice(0, 5)
      .forEach(p => console.log(p.title));

    // Task 24
    console.log("TASK 24 - GROUP BY CATEGORY");
    let grouped = products.reduce((acc, p) => {
      if (!acc[p.category]) {
        acc[p.category] = [];
      }
      acc[p.category].push(p);
      return acc;
    }, {});
    console.log(grouped);

    // Task 25
    console.log("TASK 25 - PRICE IN INR");
    products.forEach(p => {
      console.log(`${p.title} : ₹${(p.price * 85).toFixed(2)}`);
    });

    // Task 26
    console.log("TASK 26 - AMAZON FILTER");
    let amazonFilter = products.filter(
      p =>
        p.price < 500 &&
        p.rating.rate > 4 &&
        p.category === "electronics"
    );
    console.log(amazonFilter);

    // Task 27
    console.log("TASK 27 - BEST SELLER");
    console.log(highestRated);

    // Task 28
    console.log("TASK 28 - ANALYTICS DASHBOARD");
    console.log({
      totalProducts: products.length,
      totalCategories: categories.length,
      highestPriceProduct: highestPrice.title,
      lowestPriceProduct: lowestPrice.title,
      averagePrice: (totalPrice / products.length).toFixed(2),
      bestRatedProduct: highestRated.title
    });

    // Task 29
    console.log("TASK 29 - INVENTORY REPORT");
    console.log("Expensive Products:", products.filter(p => p.price > 100).length);
    console.log("Affordable Products:", products.filter(p => p.price <= 100).length);
    console.log("Electronics:", products.filter(p => p.category === "electronics").length);
    console.log("Jewellery:", products.filter(p => p.category === "jewelery").length);
    console.log("Mens Clothing:", products.filter(p => p.category === "men's clothing").length);
    console.log("Womens Clothing:", products.filter(p => p.category === "women's clothing").length);

    // Task 30
    console.log("==============================");
    console.log("TOTAL PRODUCTS:", products.length);
    console.log("TOTAL CATEGORIES:", categories.length);
    console.log("TOTAL PRICE:", totalPrice.toFixed(2));
    console.log("AVERAGE PRICE:", (totalPrice / products.length).toFixed(2));

    console.log("HIGHEST PRICE PRODUCT:", highestPrice.title);
    console.log("LOWEST PRICE PRODUCT:", lowestPrice.title);

    console.log("BEST RATED PRODUCT:", highestRated.title);
    console.log("LOWEST RATED PRODUCT:", lowestRated.title);

    console.log("PRODUCTS ABOVE $100:",
      products.filter(p => p.price > 100).length);

    console.log("PRODUCTS BELOW $50:",
      products.filter(p => p.price < 50).length);

    console.log("CATEGORY COUNTS:");
    console.log(categoryCount);

    console.log("==============================");
  })
  .catch((err) => {
    console.log("Error:", err);
  })
  .finally(() => {
    console.log("API Task Completed");
  });