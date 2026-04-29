const state = {
  all: []
}

const findProduct = (products, productId) => {
  return products.find(product => String(product.id) === String(productId))
}

const mutations = {
  RECEIVE_PRODUCTS (state, products) {
    state.all = products
  },

  ADD_TO_CART (state, { productId, quantity = 1 }) {
    const product = findProduct(state.all, productId)
    if (product) {
      product.inventory = Math.max(0, product.inventory - quantity)
    }
  },

  REMOVE_FROM_CART (state, removedProduct) {
    const product = findProduct(state.all, removedProduct.id)
    if (product) {
      product.inventory += removedProduct.quantity
    }
  },

  SET_CART_ITEM_QUANTITY (state, { productId, quantity, previousQuantity }) {
    const product = findProduct(state.all, productId)
    if (product && typeof previousQuantity !== 'undefined') {
      const quantityDiff = quantity - previousQuantity
      product.inventory = Math.max(0, product.inventory - quantityDiff)
    }
  }
}

export default {
  state,
  mutations
}
