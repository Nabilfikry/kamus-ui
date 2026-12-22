declare module 'virtual:content/topics' {
  const value: import('./lib/topic').Topic[]
  export default value
}
declare module 'virtual:content/texts' {
  const value: import('./lib/topic').TopicText[]
  export default value
}
declare module 'virtual:content/terms' {
  const value: import('./lib/topic').Term[]
  export default value
}
declare module 'virtual:content/sources' {
  const value: import('./lib/topic').Source[]
  export default value
}
declare module 'virtual:content/links' {
  const value: import('./lib/topic').ExternalLinks
  export default value
}
declare module 'virtual:content/counts' {
  const value: { terms: number; sources: number }
  export default value
}
declare module '@fontsource-variable/geist'
declare module '@fontsource-variable/geist-mono'
