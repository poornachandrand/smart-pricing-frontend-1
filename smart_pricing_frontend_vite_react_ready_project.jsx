// STEP 1: package.json
{
  "name": "smart-pricing-frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^5.0.0"
  }
}

// STEP 2: vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})

// STEP 3: index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Smart Price Compare</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

// STEP 4: src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// STEP 5: src/App.jsx
import { useState } from 'react'

export default function App() {
  const [url, setUrl] = useState('')
  const [result, setResult] = useState(null)

  const handleCompare = () => {
    const basePrice = Math.floor(Math.random() * 300) + 200

    const data = {
      item: "Sample Food Item",
      prices: {
        Swiggy: basePrice,
        Zomato: basePrice - Math.floor(Math.random() * 50),
      }
    }

    setResult(data)
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>Smart Price Compare</h1>

      <input
        type="text"
        placeholder="Paste food link here..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ padding: 10, width: '300px' }}
      />

      <button onClick={handleCompare} style={{ marginLeft: 10, padding: 10 }}>
        Compare
      </button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h2>{result.item}</h2>
          <p>Swiggy: ₹{result.prices.Swiggy}</p>
          <p>Zomato: ₹{result.prices.Zomato}</p>

          <h3>
            Cheapest: {
              result.prices.Swiggy < result.prices.Zomato
                ? 'Swiggy'
                : 'Zomato'
            }
          </h3>
        </div>
      )}
    </div>
  )
}

// STEP 6: Folder structure (IMPORTANT)
// smart-pricing-frontend/
// ├── package.json
// ├── vite.config.js
// ├── index.html
// └── src/
//     ├── main.jsx
//     └── App.jsx
