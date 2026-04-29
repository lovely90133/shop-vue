export const cartProducts = state => {
  const mergedItems = state.shoppingCart.added.reduce((acc, item) => {
    const existingItem = acc.find(i => String(i.id) === String(item.id))
    if (existingItem) {
      existingItem.quantity += item.quantity
    } else {
      acc.push({ ...item })
    }
    return acc
  }, [])

  return mergedItems.map(({ id, quantity }) => {
    const product =
      state
        .products.all
        .find(product => String(product.id) === String(id))

    if (!product) {
      return { id, quantity, title: 'Unknown Product', price: 0, shipping: 0 }
    }

    return {
      ...product,
      quantity
    }
  }).filter(item => item.quantity > 0)
}

export const itemsQuantity = state => {
  return cartProducts(state).reduce((quantity, item) => {
    return quantity + item.quantity
  }, 0)
}

export const subtotal = state => {
  const sum = cartProducts(state).reduce((subtotal, item) => {
    return subtotal + item.price * item.quantity
  }, 0)

  return state.shoppingCart.productDiscount ? sum * 0.7 : sum
}

export const taxes = state => subtotal(state) * 0.005

export const shipping = state => {
  const shippings = cartProducts(state).map(item => item.shipping)

  if (state.shoppingCart.freeShipping || !shippings.length) {
    return 0
  } else {
    return Math.max(...shippings)
  }
}

export const total = state => {
  const discout = state.shoppingCart.totalDiscount ? -100 : 0
  return subtotal(state) + taxes(state) + shipping(state) + discout
}

export const orderOnLimit = state => state.profile.data.limit <= total(state)
