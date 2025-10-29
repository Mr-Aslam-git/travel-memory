import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import EntryForm from './components/EntryForm'
import EntryCard from './components/EntryCard'
import api from './api'
export default function App(){
  const [entries,setEntries]=useState([])
  const [editing,setEditing]=useState(null)
  const [showForm,setShowForm]=useState(false)
  async function load(){ try{ const res=await api.get('/entries'); setEntries(res.data) } catch(e){ console.error(e) } }
  useEffect(()=>{ load() }, [])
  async function handleDelete(id){
    if (!confirm('Delete this entry?')) return
    try{ await api.delete(`/entries/${id}`); setEntries(entries.filter(e=>e._id!==id)) } catch(e){ console.error(e) }
  }
  function handleSaved(entry){
    setEntries(prev=>{ const found=prev.find(p=>p._id===entry._id); if(found) return prev.map(p=>p._id===entry._id?entry:p); return [entry,...prev] })
    setShowForm(false); setEditing(null)
  }
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">My Travel Memories</h2>
          <div><button onClick={()=>{ setEditing(null); setShowForm(s=>!s) }} className="px-4 py-2 bg-cyan-600 text-white rounded">{showForm? 'Close' : 'New Entry'}</button></div>
        </div>
        {showForm && <EntryForm onSaved={handleSaved} existing={editing} />}
        <div className="grid md:grid-cols-2 gap-4 mt-4">{entries.map(entry=> <EntryCard key={entry._id} entry={entry} onEdit={(e)=>{ setEditing(e); setShowForm(true) }} onDelete={handleDelete} />)}</div>
      </main>
    </div>
  )
}
