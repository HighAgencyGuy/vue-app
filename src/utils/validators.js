export const allowedStatus = ['open','in_progress','closed']

export function validateTicket({ title, status, description }){
  const errors = {}
  if(!title || !title.trim()) errors.title = 'Title is required.'
  if(!status || !allowedStatus.includes(status)) errors.status = `Status must be one of: ${allowedStatus.join(', ')}.`
  if(description && description.length > 1000) errors.description = 'Description too long (max 1000).'
  return errors
}


