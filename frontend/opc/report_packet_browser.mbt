///|
extern "js" fn packet_pick(done : (String, String) -> Unit) =
  #| done => {
  #|   const input = document.createElement('input')
  #|   input.type = 'file'
  #|   input.multiple = true
  #|   input.onchange = async () => {
  #|     const files = Array.from(input.files || [])
  #|     if (!files.length) return
  #|     if (files.length > 12 || files.some(f => !f.size) || files.reduce((a,f) => a+f.size,0) > 10*1024*1024)
  #|       return done('', '请选择最多 12 个非空文件，总计不超过 10 MiB。')
  #|     if (new Set(files.map(f=>f.name)).size !== files.length)
  #|       return done('', '有同名文件，请先区分版本。')
  #|     try {
  #|       const result = []
  #|       for (const file of files) {
  #|         const data = await new Promise((resolve,reject) => {
  #|           const reader = new FileReader()
  #|           reader.onerror = reject
  #|           reader.onload = () => resolve(reader.result.split(',')[1])
  #|           reader.readAsDataURL(file)
  #|         })
  #|         result.push({ name: file.name, data })
  #|       }
  #|       done(JSON.stringify(result), '')
  #|     } catch { done('', '无法读取所选文件，请重新选择。') }
  #|   }
  #|   input.click()
  #| }

///|
extern "js" fn packet_download(name : String, data : String) =
  #| (name, data) => {
  #|   const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0))
  #|   const a = document.createElement('a')
  #|   const url = URL.createObjectURL(new Blob([bytes], {type:'application/octet-stream'}))
  #|   a.href = url
  #|   a.download = name
  #|   a.click()
  #|   setTimeout(() => URL.revokeObjectURL(url), 10000)
  #| }
