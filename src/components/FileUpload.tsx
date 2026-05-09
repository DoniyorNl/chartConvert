import Papa from 'papaparse'
import type { FileUploadProps } from '../types'

export default function FileUpload({ onDataLoaded }: FileUploadProps) {
  const validateCsvFile = (file: File) => {
    if (file.size === 0) {
      alert("Bo'sh fayl yuklab bo'lmaydi.")
      return false
    }

    // Ba'zi brauzerlarda type bo'sh bo'lishi mumkin, shuning uchun extension ham tekshiriladi.
    const isCsvByType = file.type === 'text/csv' || file.type === 'application/vnd.ms-excel'
    const isCsvByName = file.name.toLowerCase().endsWith('.csv')

    if (!isCsvByType && !isCsvByName) {
      alert('Faqat CSV (.csv) fayl yuklang.')
      return false
    }
    return true
  }

  const handleFile = (file: File) => {
    if (!validateCsvFile(file)) return

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const cols = result.meta.fields || []
        if (cols.length === 0) {
          alert("CSV sarlavhalari topilmadi. Iltimos, header bilan fayl yuklang.")
          return
        }

        onDataLoaded(result.data as Record<string, string>[], cols)
      },
      error: (error) => {
        alert(`CSV o'qishda xatolik: ${error.message}`)
      },
    })
  }

  return (
    <div
      className='border-2 border-indigo-400 rounded-xl p-12 text-center cursor-pointer hover:bg-indigo-200 transition'
      // Drag & drop bilan tashlangan faylni ushlaymiz.
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        const file = e.dataTransfer.files[0]
        if (file) handleFile(file)
      }}
    >
      <p className='text-xl font-semibold text-indigo-600'>
        CSV faylni shu yerga tashlang
      </p>
      <p className='text-indigo-600 mt-2'>yoki</p>
      <label className='mt-4 inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg cursor-pointer hover:bg-indigo-700'>
        Fayl tanlang
        <input
          type='file'
          accept='.csv,text/csv'
          className='hidden'
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleFile(file)
            e.currentTarget.value = ''
          }}
        />
      </label>
    </div>
  )
}