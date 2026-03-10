import React, { useState } from 'react'
import axios from 'axios'

export default function AIUpload(){
  const [image, setImage] = useState('')
  const [result, setResult] = useState(null)

  async function handleSubmit(e){
    e.preventDefault()
    if(!image) return
    try{
      const resp = await axios.post('/api/waste/classify', { imageUrl: image })
      setResult(resp.data)
    }catch(err){
      setResult({ error: 'AI error' })
    }
  }

  return (
    <div>
      <h4 className="font-medium">Upload / Paste Image URL</h4>
      <form onSubmit={handleSubmit} className="mt-2">
        <input value={image} onChange={e=>setImage(e.target.value)} placeholder="Image URL" className="w-full p-2 rounded bg-slate-800" />
        <button className="mt-2 px-4 py-2 bg-blue-600 rounded">Classify</button>
      </form>
      {result && (
        <div className="mt-4 p-3 bg-white/5 rounded">
          {result.error ? <div className="text-red-400">{result.error}</div> : (
            <div>
              <div>Category: <strong>{result.category}</strong></div>
              <div>Confidence: {result.confidence}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
