export const instagram = 'https://www.instagram.com/portrait_sketch_0411?igsh=MXhyamxqYjNjY2huZg%3D%3D&utm_source=qr'
export const email = 'patelprit1199@gmail.com'

export function whatsapp(size) {
  const message = size
    ? `Hi! I'd like to order an ${size} pencil portrait.`
    : "Hi! I'd like to commission a pencil portrait."
  return `https://wa.me/919429249053?text=${encodeURIComponent(message)}`
}
