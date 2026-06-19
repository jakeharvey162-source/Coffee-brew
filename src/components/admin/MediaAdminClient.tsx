'use client'

import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Upload, Copy, Check, Image, Trash2, X } from 'lucide-react'

interface MediaFile {
  name: string
  url: string
  size: number
  type: string
  uploadedAt: string
}

export default function MediaAdminClient() {
  const [files, setFiles] = useState<MediaFile[]>([])
  const [uploading, setUploading] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const uploadFile = useCallback(async (file: File) => {
    setUploading(true)
    setError('')
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch('/api/admin/media/upload', { method: 'POST', body: formData })
    const data = await res.json()
    if (data.error) setError(data.error)
    else {
      setFiles(prev => [{
        name: file.name,
        url: data.url,
        size: file.size,
        type: file.type,
        uploadedAt: new Date().toISOString(),
      }, ...prev])
    }
    setUploading(false)
  }, [])

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragOver(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    droppedFiles.forEach(uploadFile)
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(e.target.files || [])
    selectedFiles.forEach(uploadFile)
  }

  function copyUrl(url: string) {
    navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    setTimeout(() => setCopiedUrl(null), 2000)
  }

  function formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${
          dragOver ? 'border-[#c8a96e] bg-[#c8a96e]/5' : 'border-gray-700 hover:border-gray-600'
        }`}
      >
        <input ref={inputRef} type="file" multiple accept="image/*,video/*,.pdf" onChange={handleFileChange} className="hidden" />
        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-2 border-[#c8a96e] border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-400">Uploading...</p>
          </div>
        ) : (
          <>
            <Upload className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-white font-medium mb-1">Drop files here or click to upload</p>
            <p className="text-gray-500 text-sm">Supports images, videos, and PDFs up to 50MB</p>
          </>
        )}
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm flex items-center justify-between">
          {error}
          <button onClick={() => setError('')}><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* File Grid */}
      {files.length === 0 ? (
        <div className="text-center py-12 text-gray-600">
          <Image className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No files uploaded yet. Upload files to use them across your site.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {files.map((file, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group relative bg-gray-900 border border-gray-800 rounded-xl overflow-hidden"
            >
              {file.type.startsWith('image/') ? (
                <div className="aspect-square overflow-hidden">
                  <img src={file.url} alt={file.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ) : (
                <div className="aspect-square flex items-center justify-center bg-gray-800">
                  <Image className="w-8 h-8 text-gray-600" />
                </div>
              )}
              <div className="p-2">
                <p className="text-white text-xs truncate">{file.name}</p>
                <p className="text-gray-500 text-[10px]">{formatSize(file.size)}</p>
              </div>
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => copyUrl(file.url)} className="p-1.5 bg-black/60 rounded-lg text-white hover:bg-black/80">
                  {copiedUrl === file.url ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
