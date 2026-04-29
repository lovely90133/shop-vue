const state = {
  added: [],
  productDiscount: false,
  totalDiscount: false,
  freeShipping: false
}

const findCartItem = (added, productId) => {
  return added.find(product => String(product.id) === String(productId))
}

const mutations = {
  ADD_TO_CART (state, { productId, quantity = 1 }) {
    const record = findCartItem(state.added, productId)

    if (!record) {
      state.added.push({
        id: productId,
        quantity: quantity
      })
    } else {
      record.quantity += quantity
    }
  },

  MERGE_CART_ITEMS (state) {
    const mergedItems = []
    state.added.forEach(item => {
      const existingItem = mergedItems.find(i => String(i.id) === String(item.id))
      if (existingItem) {
        existingItem.quantity += item.quantity
      } else {
        mergedItems.push({ ...item })
      }
    })
    state.added = mergedItems
  },

  REMOVE_FROM_CART (state, item) {
    const index = state.added.findIndex(added => String(added.id) === String(item.id))
    if (index > -1) {
      state.added.splice(index, 1)
    }
  },

  SET_CART_ITEM_QUANTITY (state, { productId, quantity }) {
    const record = findCartItem(state.added, productId)
    if (record) {
      record.quantity = Math.max(0, quantity)
    }
  },

  CLEAR_CART (state) {
    state.added = []
  },

  TOGGLE_COUPON (state, coupon) {
    const coupons = {
      '1': 'productDiscount',
      '2': 'totalDiscount',
      '3': 'freeShipping'
    }

    if (coupons[coupon.id]) {
      state[coupons[coupon.id]] = !state[coupons[coupon.id]]
    }
  }
}

export default {
  state,
  mutations
}
