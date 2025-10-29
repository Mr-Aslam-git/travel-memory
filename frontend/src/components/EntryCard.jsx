import React from 'react'
export default function EntryCard({ entry, onEdit, onDelete }){
  return (
    <article className="bg-white rounded shadow p-3 flex gap-3">
      {entry.image && <img src={entry.image} alt={entry.title} className="w-36 h-28 object-cover rounded" />}
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{entry.title}</h3>
        <div className="text-sm text-gray-500">{entry.location} • {new Date(entry.date).toLocaleDateString()}</div>
        <p className="mt-2 text-sm">{entry.notes}</p>
        <div className="mt-3 flex gap-2">
          <button onClick={()=>onEdit(entry)} className="px-3 py-1 bg-yellow-400 rounded">Edit</button>
          <button onClick={()=>onDelete(entry._id)} className="px-3 py-1 bg-red-400 rounded">Delete</button>
        </div>
      </div>
    </article>
  )
}
