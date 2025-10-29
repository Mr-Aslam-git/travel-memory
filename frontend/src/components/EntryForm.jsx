import React, { useState } from 'react'
import api from '../api'
export default function EntryForm({ onSaved, existing }){
  const [title,setTitle]=useState(existing?.title||'')
  const [location,setLocation]=useState(existing?.location||'')
  const [notes,setNotes]=useState(existing?.notes||'')
  const [imageData,setImageData]=useState(existing?.image||'')
  const [loading,setLoading]=useState(false)
  function handleFile(e){
    const file=e.target.files?.[0]; if(!file) return;
    const reader=new FileReader(); reader.onload=()=>setImageData(reader.result); reader.readAsDataURL(file);
  }
  async function handleSubmit(e){
    e.preventDefault(); setLoading(true);
    try{
      const payload={title,location,notes,image:imageData};
      let res = existing ? await api.put(`/entries/${existing._id}`, payload) : await api.post('/entries', payload);
      onSaved(res.data)
    }catch(err){ console.error(err); alert('Could not save entry') } finally { setLoading(false) }
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4 bg-white rounded shadow">
      <input className="w-full p-2 border rounded" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <input className="w-full p-2 border rounded" placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)} />
      <textarea className="w-full p-2 border rounded" placeholder="Notes" value={notes} onChange={e=>setNotes(e.target.value)} />
      <input type="file" accept="image/*" onChange={handleFile} />
      {imageData && <img src={imageData} alt="preview" className="w-48 h-32 object-cover rounded" />}
      <div className="flex gap-2"><button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded" disabled={loading}>{loading? 'Saving...' : 'Save'}</button></div>
    </form>
  )
}
