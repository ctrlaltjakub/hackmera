import {GET} from '../api/download.js'

// Vite does not run Vercel rewrites during local development or preview.
function downloads(server) {
  server.middlewares.use('/download', async (req,res,next) => {
    if (!['GET','HEAD'].includes(req.method)) return next()
    const {status,headers} = await GET()
    res.writeHead(status,Object.fromEntries(headers)).end()
  })
}

export default {
  plugins:[{name:'apk-download', configureServer:downloads, configurePreviewServer:downloads}]
}
