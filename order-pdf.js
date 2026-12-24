import { jsPDF } from 'jspdf'

export function orderPdf({ arabic, brand, branch, title, lines, total, logoPath }) {
  const canvas = document.createElement('canvas')
  canvas.width = 560
  canvas.height = 410 + lines.reduce((height, line) => height + 89 + line.options.length * 39, 0)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = '#151515'
  ctx.strokeStyle = '#151515'
  ctx.save()
  ctx.translate(232, 24)
  ctx.scale(2, 2)
  ctx.lineWidth = 3
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.stroke(new Path2D(logoPath))
  ctx.restore()

  const write = (value, y, size, bold = false, centered = false) => {
    ctx.direction = arabic ? 'rtl' : 'ltr'
    ctx.textAlign = centered ? 'center' : arabic ? 'right' : 'left'
    ctx.font = `${bold ? 'bold ' : ''}${size}px Arial, sans-serif`
    ctx.fillText(value, centered ? 280 : arabic ? 532 : 28, y, 504)
  }
  const rule = y => ctx.fillRect(28, y, 504, 2)
  write(brand, 156, 39, true, true)
  write(title, 202, 31, true, true)
  write(branch, 243, 25, false, true)
  rule(267)
  let y = 310
  for (const line of lines) {
    write(`${line.quantity} × ${line.name}`, y, 31, true)
    y += 37
    for (const option of line.options) {
      write(option, y, 25)
      y += 39
    }
    write(line.subtotal, y, 27)
    y += 52
  }
  rule(y - 21)
  write(total, y + 25, 34, true)
  const height = canvas.height * 80 / canvas.width
  const pdf = new jsPDF({ unit: 'mm', format: [80, height], compress: true })
  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 80, height)
  return new File([pdf.output('blob')], 'cafe-order.pdf', { type: 'application/pdf' })
}
