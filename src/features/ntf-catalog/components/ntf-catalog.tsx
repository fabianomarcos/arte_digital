import { useState } from 'react'

function NTFCatalog() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>KURIO Marketplace</h1>

      <button onClick={() => setCount((value) => value + 1)}>
        Count is {count}
      </button>
    </main>
  )
}

export default NTFCatalog
