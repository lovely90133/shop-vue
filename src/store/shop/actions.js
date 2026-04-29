import api from './../../api/fixtures'

export const getProfile = ({ commit }) => {
  api.getProfile(profile => {
    commit('RECEIVE_PROFILE', profile)
  })
}

export const getProducts = ({ commit }) => {
  api.getProducts(products => {
    commit('RECEIVE_PRODUCTS', products)
  })
}

export const getPromotions = ({ commit }) => {
  api.getPromotions(promotions => {
    commit('RECEIVE_PROMOTIONS', promotions)
  })
}

export const addToCart = ({ commit }, product) => {
  if (product.inventory > 0) {
    commit('ADD_TO_CART', { productId: product.id, quantity: 1 })
  }
}

export const removeFromCart = ({ commit }, product) => {
  commit('REMOVE_FROM_CART', product)
}

export const setCartItemQuantity = ({ commit, state }, { productId, quantity }) => {
  const currentItem = state.shoppingCart.added.find(item => String(item.id) === String(productId))
  if (!currentItem) return

  const previousQuantity = currentItem.quantity
  const quantityDiff = quantity - previousQuantity
  const product = state.products.all.find(p => String(p.id) === String(productId))

  if (product && quantityDiff > 0 && product.inventory < quantityDiff) {
    return
  }

  if (quantity <= 0) {
    if (product) {
      commit('REMOVE_FROM_CART', { id: productId, quantity: previousQuantity })
    }
  } else {
    commit('SET_CART_ITEM_QUANTITY', { productId, quantity, previousQuantity })
  }
}

export const updateCartItemQuantity = ({ commit, state }, { productId, delta }) => {
  const currentItem = state.shoppingCart.added.find(item => String(item.id) === String(productId))
  if (!currentItem) return

  const newQuantity = currentItem.quantity + delta
  setCartItemQuantity({ commit, state }, { productId, quantity: newQuantity })
}

export const toggleCoupon = ({ commit }, coupon) => {
  commit('TOGGLE_COUPON', coupon)
}
