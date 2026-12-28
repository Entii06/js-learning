const updateCity = (state, city) => {
  const cityUpdated = {
    ...state,
    user: { ...state.user, address: { ...state.address, city: city } },
  };
  return cityUpdated;
};

const state = {
  user: { name: "Alice", address: { city: "Hanoi", zip: "100000" } },
  theme: "dark",
};

const next = updateCity(state, "Da Nang");
console.log(next.user.address.city); // "Da Nang"
console.log(state.user.address.city); // "Hanoi", phải giữ nguyên
console.log(next.theme); // "dark
