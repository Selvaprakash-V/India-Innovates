import React, { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'

export default function AIUpload(){
  const [image, setImage] = useState('')
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  function handleFile(e){
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    // In production upload to storage and send URL to AI
  }

  async function handleSubmit(e){
    e.preventDefault()
    if(!image && !preview) return
    setLoading(true)
    try{
      const resp = await axios.post('/api/waste/classify', { imageUrl: image || preview })
      setResult(resp.data)
    }catch(err){
      setResult({ error: 'AI error' })
    } finally { setLoading(false) }
  }

  return (
    <div>
      <h4 className="font-medium">AI Waste Classifier</h4>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3 glass rounded">
          <input type="file" accept="image/*" onChange={handleFile} />
          <div className="mt-3 text-sm muted">Or paste image URL</div>
          <input value={image} onChange={e=>setImage(e.target.value)} placeholder="Image URL" className="w-full mt-2 p-2 rounded bg-slate-800" />
          <button onClick={handleSubmit} className="mt-3 btn-primary">{loading ? 'Analyzing...' : 'Classify'}</button>
        </div>

        <div className="p-3 glass rounded h-full">
          <div className="text-sm muted">Preview</div>
          {preview ? <img src={preview} alt="preview" className="mt-2 rounded w-full h-48 object-cover" /> : <div className="mt-2 muted text-sm">No preview</div>}
          <motion.div initial={{opacity:0}} animate={{opacity: result ? 1 : 0}} className="mt-4 p-3 bg-white/3 rounded">
            {result ? (
              result.error ? <div className="text-red-400">{result.error}</div> : (
                <div>
                  <div className="font-semibold">{result.category}</div>
                  <div className="muted">Confidence: {result.confidence}</div>
                </div>
              )
            ) : <div className="muted">No result yet</div>}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
