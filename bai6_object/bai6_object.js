const cart = {
  Keyboard: { price: 850000, qty: 2 },
  Mouse: { price: 320000, qty: 1 },
  Screen: { price: 4200000, qty: 1 },
};

const cartSummary = (cart) => {
  const listCart = Object.entries(cart);
  const summary = listCart.reduce(
    (acc, item) => {
      acc.itemCount += item[1].qty;
      acc.total += item[1].price * item[1].qty;
      if (item[1].price * item[1].qty > acc.productPrice) {
        acc.productPrice = item[1].price * item[1].qty;
        acc.mostExpensive = item[0];
      }
      return acc;
    },
    {
      total: 0,
      itemCount: 0,
      productPrice: 0,
      mostExpensive: "",
    },
  );

  console.log(summary);
};

cartSummary(cart);
