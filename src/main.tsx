import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { products } from './data/products.ts'
import { fetchCommerceProducts, mergeCatalogProducts } from './lib/commerce.ts'

fetchCommerceProducts()
  .then((commercialProducts) => products.splice(0, products.length, ...mergeCatalogProducts(products, commercialProducts)))
  .catch(() => undefined)
  .finally(() => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
